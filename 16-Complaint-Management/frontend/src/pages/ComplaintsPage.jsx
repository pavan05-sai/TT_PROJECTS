import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { fetchComplaints, fetchSummary, setComplaintStatus, submitComplaint, trackComplaint } from "../api/complaintApi";
import ComplaintForm, { CATEGORIES } from "../components/ComplaintForm.jsx";
import Notice from "../components/Notice.jsx";

const STATUS = {
  OPEN: { label: "Open", cls: "red" },
  IN_PROGRESS: { label: "In progress", cls: "amber" },
  RESOLVED: { label: "Resolved", cls: "green" },
};
const catLabel = (v) => CATEGORIES.find(([k]) => k === v)?.[1] || v;
const fmt = (d) => (d ? String(d).replace("T", " ").slice(0, 16) : "-");

export default function ComplaintsPage() {
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({ total: 0, open: 0, inProgress: 0, resolved: 0 });
  const [filter, setFilter] = useState("");
  const [trackCode, setTrackCode] = useState("");
  const [tracked, setTracked] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [list, sum] = await Promise.all([fetchComplaints(filter), fetchSummary()]);
      setItems(list);
      setSummary(sum);
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const submit = async (data) => {
    setSaving(true);
    try {
      const c = await submitComplaint(data);
      setNotice({ type: "success", text: `Complaint submitted. Your complaint ID is ${c.complaintCode} (status: Open). Keep it to track your complaint.` });
      await load();
      return true;
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); return false; }
    finally { setSaving(false); }
  };

  const changeStatus = async (c, status) => {
    try {
      await setComplaintStatus(c.id, status);
      setNotice({ type: "success", text: `${c.complaintCode} is now ${STATUS[status].label.toLowerCase()}` });
      if (tracked?.id === c.id) setTracked(null);
      await load();
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); await load(); }
  };

  const track = async (e) => {
    e.preventDefault();
    if (!trackCode.trim()) { setNotice({ type: "error", text: "Enter a complaint ID such as CMP-00001" }); return; }
    try { setTracked(await trackComplaint(trackCode)); }
    catch (err) { setTracked(null); setNotice({ type: "error", text: errorMessage(err) }); }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <div className="grid" style={{ marginBottom: 18 }}>
        <div className="stat"><div className="label">Total</div><div className="value">{summary.total}</div></div>
        <div className="stat"><div className="label">Open</div><div className="value" style={{ color: "var(--bad)" }}>{summary.open}</div></div>
        <div className="stat"><div className="label">In progress</div><div className="value" style={{ color: "var(--warn)" }}>{summary.inProgress}</div></div>
        <div className="stat"><div className="label">Resolved</div><div className="value" style={{ color: "var(--ok)" }}>{summary.resolved}</div></div>
      </div>

      <div className="two-col">
        <section className="card">
          <h2>Submit a complaint</h2>
          <ComplaintForm onSubmit={submit} saving={saving} />
        </section>
        <section className="card">
          <h2>Track a complaint</h2>
          <form className="toolbar" onSubmit={track}>
            <input placeholder="Complaint ID, e.g. CMP-00001" value={trackCode} onChange={(e) => setTrackCode(e.target.value)} />
            <button className="btn">Check status</button>
          </form>
          {tracked ? (
            <div>
              <p><strong>{tracked.complaintCode}</strong> - {tracked.title}</p>
              <p>Status: <span className={`badge ${STATUS[tracked.status].cls}`}>{STATUS[tracked.status].label}</span></p>
              <p className="muted">Category: {catLabel(tracked.category)} · Submitted {fmt(tracked.createdAt)}{tracked.resolvedAt ? ` · Resolved ${fmt(tracked.resolvedAt)}` : ""}</p>
            </div>
          ) : <p className="muted">Enter the ID you received after submitting to see whether it is still open or resolved.</p>}
        </section>
      </div>

      <section className="card">
        <div className="toolbar">
          <h2 style={{ margin: 0 }}>All complaints</h2>
          <span className="spacer" />
          <label htmlFor="filter" className="muted">Filter by status</label>
          <select id="filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All</option>
            {Object.entries(STATUS).map(([v, s]) => <option key={v} value={v}>{s.label}</option>)}
          </select>
        </div>
        {loading ? <div className="loading">Loading complaints…</div> : items.length === 0 ? (
          <div className="empty">{filter ? `No ${STATUS[filter].label.toLowerCase()} complaints.` : "No complaints submitted yet."}</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>ID</th><th>Title</th><th>Category</th><th>Submitted</th><th>Status</th><th>Update status</th></tr></thead>
              <tbody>
                {items.map((c) => (
                  <tr key={c.id}>
                    <td><strong>{c.complaintCode}</strong></td>
                    <td><div>{c.title}</div><div className="muted" style={{ fontSize: ".8rem" }}>{c.description}</div></td>
                    <td>{catLabel(c.category)}</td><td>{fmt(c.createdAt)}</td>
                    <td><span className={`badge ${STATUS[c.status].cls}`}>{STATUS[c.status].label}</span></td>
                    <td>
                      <select value={c.status} onChange={(e) => changeStatus(c, e.target.value)} aria-label={`Status of ${c.complaintCode}`}>
                        {Object.entries(STATUS).map(([v, s]) => <option key={v} value={v}>{s.label}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

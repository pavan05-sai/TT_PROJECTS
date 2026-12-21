import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { createApplication, deleteApplication, fetchApplications, fetchSummary, setApplicationStatus, updateApplication } from "../api/jobApi";
import JobForm, { STATUSES } from "../components/JobForm.jsx";
import Notice from "../components/Notice.jsx";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [summary, setSummary] = useState({ total: 0, matching: 0, byStatus: {} });
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [list, sum] = await Promise.all([fetchApplications(filter), fetchSummary(filter)]);
      setJobs(list);
      setSummary(sum);
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const save = async (data) => {
    setSaving(true);
    try {
      if (editing) {
        await updateApplication(editing.id, data);
        setNotice({ type: "success", text: "Application updated" });
        setEditing(null);
      } else {
        await createApplication(data);
        setNotice({ type: "success", text: "Application added" });
      }
      await load();
      return true;
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); return false; }
    finally { setSaving(false); }
  };

  const changeStatus = async (job, status) => {
    try {
      await setApplicationStatus(job.id, status);
      setNotice({ type: "success", text: `${job.companyName}: status changed to ${status.toLowerCase()}` });
      await load();
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  const remove = async (job) => {
    if (!window.confirm(`Delete the application to ${job.companyName}?`)) return;
    try {
      await deleteApplication(job.id);
      setNotice({ type: "success", text: "Application deleted" });
      if (editing?.id === job.id) setEditing(null);
      await load();
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  const meta = (v) => STATUSES.find((s) => s.value === v);

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <div className="grid" style={{ marginBottom: 18 }}>
        <div className="stat"><div className="label">Total applications</div><div className="value">{summary.total}</div></div>
        {STATUSES.map((s) => (
          <div className="stat" key={s.value}><div className="label">{s.label}</div><div className="value">{summary.byStatus?.[s.value] ?? 0}</div></div>
        ))}
      </div>

      <section className="card">
        <h2>{editing ? "Edit application" : "Add application"}</h2>
        <JobForm editing={editing} onSubmit={save} onCancel={() => setEditing(null)} saving={saving} />
      </section>

      <section className="card">
        <div className="toolbar">
          <h2 style={{ margin: 0 }}>Applications {filter && <span className="muted">({summary.matching} {meta(filter)?.label.toLowerCase()})</span>}</h2>
          <span className="spacer" />
          <label htmlFor="filter" className="muted">Filter by status</label>
          <select id="filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All</option>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        {loading ? <div className="loading">Loading applications…</div> : jobs.length === 0 ? (
          <div className="empty">{filter ? `No applications with status "${meta(filter)?.label}".` : "No applications yet. Add your first one above."}</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Company</th><th>Role</th><th>Applied on</th><th>Status</th><th>Update status</th><th /></tr></thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.id}>
                    <td><strong>{j.companyName}</strong></td><td>{j.jobRole}</td><td>{j.applicationDate}</td>
                    <td><span className={`badge ${meta(j.status)?.cls}`}>{meta(j.status)?.label}</span></td>
                    <td>
                      <select value={j.status} onChange={(e) => changeStatus(j, e.target.value)} aria-label={`Status for ${j.companyName}`}>
                        {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                      </select>
                    </td>
                    <td className="btn-row">
                      <button className="btn small secondary" onClick={() => { setEditing(j); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                      <button className="btn small danger" onClick={() => remove(j)}>Delete</button>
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

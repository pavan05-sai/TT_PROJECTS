import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { deleteFeedback, fetchFeedback, fetchSummary, submitFeedback } from "../api/feedbackApi";
import FeedbackForm from "../components/FeedbackForm.jsx";
import Notice from "../components/Notice.jsx";
import Stars from "../components/Stars.jsx";

export default function FeedbackPage() {
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({ totalFeedback: 0, averageRating: 0, distribution: {} });
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [list, sum] = await Promise.all([fetchFeedback(filter), fetchSummary()]);
      setItems(list);
      setSummary(sum);
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const submit = async (data) => {
    setSaving(true);
    try { await submitFeedback(data); setNotice({ type: "success", text: "Thank you! Your feedback has been submitted." }); await load(); return true; }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); return false; }
    finally { setSaving(false); }
  };

  const remove = async (f) => {
    if (!window.confirm("Delete this feedback entry?")) return;
    try { await deleteFeedback(f.id); setNotice({ type: "success", text: "Feedback deleted" }); await load(); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <div className="grid" style={{ marginBottom: 18 }}>
        <div className="stat"><div className="label">Average rating</div><div className="value">{summary.totalFeedback ? summary.averageRating.toFixed(2) : "-"} <span className="stars" style={{ fontSize: "1rem" }}>★</span></div></div>
        <div className="stat"><div className="label">Total feedback</div><div className="value">{summary.totalFeedback}</div></div>
        {[5, 4, 3, 2, 1].map((n) => (
          <div className="stat" key={n}><div className="label">{n} star</div><div className="value">{summary.distribution?.[n] ?? 0}</div></div>
        ))}
      </div>

      <section className="card">
        <h2>Submit feedback</h2>
        <FeedbackForm onSubmit={submit} saving={saving} />
      </section>

      <section className="card">
        <div className="toolbar">
          <h2 style={{ margin: 0 }}>Feedback received</h2>
          <span className="spacer" />
          <label htmlFor="filter" className="muted">Filter by rating</label>
          <select id="filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All ratings</option>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star{n > 1 ? "s" : ""}</option>)}
          </select>
        </div>
        {loading ? <div className="loading">Loading feedback…</div> : items.length === 0 ? (
          <div className="empty">{filter ? `No feedback with a rating of ${filter}.` : "No feedback submitted yet."}</div>
        ) : items.map((f) => (
          <div key={f.id} style={{ borderTop: "1px solid var(--border)", padding: "12px 0" }}>
            <div className="btn-row">
              <strong>{f.studentName}</strong>
              <span className="badge blue">{f.courseName}</span>
              <Stars value={f.rating} />
              <span className="spacer" />
              <span className="muted">{String(f.submittedAt).replace("T", " ").slice(0, 16)}</span>
              <button className="btn small danger" onClick={() => remove(f)}>Delete</button>
            </div>
            <p style={{ margin: "6px 0 0" }}>{f.comments || <span className="muted">No comments</span>}</p>
          </div>
        ))}
      </section>
    </>
  );
}

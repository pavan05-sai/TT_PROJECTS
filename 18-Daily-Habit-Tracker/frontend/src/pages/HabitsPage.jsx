import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { completeHabit, createHabit, deleteHabit, fetchOverview, renameHabit, undoHabit } from "../api/habitApi";
import Notice from "../components/Notice.jsx";

const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export default function HabitsPage() {
  const [date, setDate] = useState(today());
  const [overview, setOverview] = useState(null);
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState("");
  const [editing, setEditing] = useState(null); // { id, name }
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    if (!date) return;
    setLoading(true);
    try { setOverview(await fetchOverview(date)); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, [date]);

  useEffect(() => { load(); }, [load]);

  const add = async (e) => {
    e.preventDefault();
    if (!name.trim()) { setNameError("Habit name is required"); return; }
    setNameError("");
    try { await createHabit(name.trim()); setNotice({ type: "success", text: "Habit added" }); setName(""); await load(); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  const saveEdit = async () => {
    if (!editing.name.trim()) { setNotice({ type: "error", text: "Habit name is required" }); return; }
    try { await renameHabit(editing.id, editing.name.trim()); setNotice({ type: "success", text: "Habit updated" }); setEditing(null); await load(); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  const toggle = async (h) => {
    try {
      if (h.completed) { await undoHabit(h.habitId, date); setNotice({ type: "success", text: `"${h.name}" marked pending for ${date}` }); }
      else { await completeHabit(h.habitId, date); setNotice({ type: "success", text: `"${h.name}" completed for ${date}` }); }
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    await load();
  };

  const remove = async (h) => {
    if (!window.confirm(`Delete habit "${h.name}" and its history?`)) return;
    try { await deleteHabit(h.habitId); setNotice({ type: "success", text: "Habit deleted" }); await load(); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  const completed = overview?.habits.filter((h) => h.completed) || [];
  const pending = overview?.habits.filter((h) => !h.completed) || [];

  const row = (h) => (
    <div key={h.habitId} className="option" style={{ cursor: "default" }}>
      <input type="checkbox" checked={h.completed} onChange={() => toggle(h)} aria-label={`Toggle ${h.name}`} />
      {editing?.id === h.habitId ? (
        <>
          <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
          <button className="btn small" onClick={saveEdit}>Save</button>
          <button className="btn small secondary" onClick={() => setEditing(null)}>Cancel</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: h.completed ? "line-through" : "none", flex: 1 }}>{h.name}</span>
          <span className="badge grey" title="Total days completed">{h.totalCompletions} day(s)</span>
          <button className="btn small secondary" onClick={() => setEditing({ id: h.habitId, name: h.name })}>Edit</button>
          <button className="btn small danger" onClick={() => remove(h)}>Delete</button>
        </>
      )}
    </div>
  );

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <section className="card">
        <h2>Add a habit</h2>
        <form onSubmit={add} className="toolbar" noValidate>
          <input placeholder="e.g. Practise coding for 1 hour" value={name} onChange={(e) => setName(e.target.value)} style={{ minWidth: 260 }} />
          <button className="btn">Add Habit</button>
          {nameError && <span className="field-error">{nameError}</span>}
        </form>
      </section>

      <section className="card">
        <div className="toolbar">
          <h2 style={{ margin: 0 }}>Habits for the day</h2>
          <span className="spacer" />
          <label htmlFor="date" className="muted">Date</label>
          <input id="date" type="date" max={today()} value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="grid" style={{ marginBottom: 14 }}>
          <div className="stat"><div className="label">Completed</div><div className="value" style={{ color: "var(--ok)" }}>{overview?.completed ?? 0}</div></div>
          <div className="stat"><div className="label">Pending</div><div className="value" style={{ color: "var(--warn)" }}>{overview?.pending ?? 0}</div></div>
          <div className="stat"><div className="label">Total habits</div><div className="value">{overview?.total ?? 0}</div></div>
        </div>
        {loading ? <div className="loading">Loading habits for {date}…</div> : overview?.total === 0 ? (
          <div className="empty">No habits yet. Add your first habit above.</div>
        ) : (
          <div className="two-col">
            <div><h3>✅ Completed ({completed.length})</h3>{completed.length === 0 ? <div className="muted">Nothing completed on {date} yet.</div> : completed.map(row)}</div>
            <div><h3>⏳ Pending ({pending.length})</h3>{pending.length === 0 ? <div className="muted">All habits are done for {date}. 🎉</div> : pending.map(row)}</div>
          </div>
        )}
      </section>
    </>
  );
}

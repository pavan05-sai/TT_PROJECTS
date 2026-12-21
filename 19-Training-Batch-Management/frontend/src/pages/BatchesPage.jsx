import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { addStudent, createBatch, deleteBatch, fetchBatches, removeStudent, searchStudents } from "../api/batchApi";
import BatchCard from "../components/BatchCard.jsx";
import Notice from "../components/Notice.jsx";

const empty = { batchName: "", courseName: "", startDate: "" };

export default function BatchesPage() {
  const [batches, setBatches] = useState([]);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [roll, setRoll] = useState("");
  const [found, setFound] = useState(null); // null = no search yet
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    try { setBatches(await fetchBatches()); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.batchName.trim()) err.batchName = "Batch name is required";
    if (!form.courseName.trim()) err.courseName = "Course name is required";
    if (!form.startDate) err.startDate = "Start date is required";
    setErrors(err);
    if (Object.keys(err).length) return;
    try {
      await createBatch({ batchName: form.batchName.trim(), courseName: form.courseName.trim(), startDate: form.startDate });
      setNotice({ type: "success", text: "Batch created" });
      setForm(empty);
      await load();
    } catch (e2) { setNotice({ type: "error", text: errorMessage(e2) }); }
  };

  const onAdd = async (batchId, data) => {
    try { await addStudent(batchId, data); setNotice({ type: "success", text: "Student added to the batch" }); await load(); return true; }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); return false; }
  };

  const onRemove = async (s) => {
    if (!window.confirm(`Remove ${s.name} (${s.rollNumber}) from ${s.batchName}?`)) return;
    try { await removeStudent(s.id); setNotice({ type: "success", text: "Student removed" }); setFound(null); await load(); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  const onDelete = async (b) => {
    if (!window.confirm(`Delete batch "${b.batchName}" and its ${b.studentCount} student(s)?`)) return;
    try { await deleteBatch(b.id); setNotice({ type: "success", text: "Batch deleted" }); setFound(null); await load(); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  const search = async (e) => {
    e.preventDefault();
    if (!roll.trim()) { setNotice({ type: "error", text: "Enter a roll number to search" }); return; }
    try { setFound(await searchStudents(roll.trim())); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <div className="two-col">
        <section className="card">
          <h2>Create a batch</h2>
          <form onSubmit={submit} noValidate>
            <div className="grid-form">
              <div className="field">
                <label htmlFor="bn">Batch name</label>
                <input id="bn" value={form.batchName} onChange={(e) => setForm({ ...form, batchName: e.target.value })} placeholder="e.g. FSD-Batch-1" />
                {errors.batchName && <span className="field-error">{errors.batchName}</span>}
              </div>
              <div className="field">
                <label htmlFor="cn">Course name</label>
                <input id="cn" value={form.courseName} onChange={(e) => setForm({ ...form, courseName: e.target.value })} />
                {errors.courseName && <span className="field-error">{errors.courseName}</span>}
              </div>
              <div className="field">
                <label htmlFor="sd">Start date</label>
                <input id="sd" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
                {errors.startDate && <span className="field-error">{errors.startDate}</span>}
              </div>
            </div>
            <div style={{ marginTop: 14 }}><button className="btn">Create Batch</button></div>
          </form>
        </section>

        <section className="card">
          <h2>Search student by roll number</h2>
          <form className="toolbar" onSubmit={search}>
            <input placeholder="e.g. 22CS101" value={roll} onChange={(e) => setRoll(e.target.value)} />
            <button className="btn">Search</button>
            {found && <button type="button" className="btn secondary" onClick={() => { setFound(null); setRoll(""); }}>Clear</button>}
          </form>
          {found === null ? <p className="muted">Searches all batches (partial roll numbers work too).</p> : found.length === 0 ? (
            <div className="empty">No student found with roll number “{roll}”.</div>
          ) : (
            <div className="table-wrap">
              <table style={{ minWidth: 340 }}>
                <thead><tr><th>Roll no.</th><th>Name</th><th>Batch</th></tr></thead>
                <tbody>{found.map((s) => <tr key={s.id}><td><strong>{s.rollNumber}</strong></td><td>{s.name}</td><td><span className="badge blue">{s.batchName}</span></td></tr>)}</tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {loading ? <div className="loading">Loading batches…</div> : batches.length === 0 ? (
        <div className="card empty">No batches yet. Create the first batch above.</div>
      ) : batches.map((b) => <BatchCard key={b.id} batch={b} onAddStudent={onAdd} onRemoveStudent={onRemove} onDelete={onDelete} />)}
    </>
  );
}

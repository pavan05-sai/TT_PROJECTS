import { useState } from "react";

/** One batch with its students and an inline "add student" form. */
export default function BatchCard({ batch, onAddStudent, onRemoveStudent, onDelete }) {
  const [form, setForm] = useState({ name: "", rollNumber: "" });
  const [errors, setErrors] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!form.rollNumber.trim()) err.rollNumber = "Roll number is required";
    setErrors(err);
    if (Object.keys(err).length) return;
    const ok = await onAddStudent(batch.id, { name: form.name.trim(), rollNumber: form.rollNumber.trim() });
    if (ok) setForm({ name: "", rollNumber: "" });
  };

  return (
    <section className="card">
      <div className="toolbar">
        <h2 style={{ margin: 0 }}>{batch.batchName}</h2>
        <span className="badge blue">{batch.studentCount} student{batch.studentCount === 1 ? "" : "s"}</span>
        <span className="spacer" />
        <button className="btn small danger" onClick={() => onDelete(batch)}>Delete batch</button>
      </div>
      <p className="muted">Course: <strong>{batch.courseName}</strong> · Starts {batch.startDate}</p>

      {batch.students.length === 0 ? <div className="empty">No students in this batch yet.</div> : (
        <div className="table-wrap">
          <table style={{ minWidth: 380 }}>
            <thead><tr><th>Roll no.</th><th>Name</th><th /></tr></thead>
            <tbody>
              {batch.students.map((s) => (
                <tr key={s.id}><td><strong>{s.rollNumber}</strong></td><td>{s.name}</td>
                  <td><button className="btn small secondary" onClick={() => onRemoveStudent(s)}>Remove</button></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <form onSubmit={submit} noValidate style={{ marginTop: 12 }}>
        <div className="grid-form">
          <div className="field">
            <label>Student name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>
          <div className="field">
            <label>Roll number</label>
            <input value={form.rollNumber} onChange={(e) => setForm({ ...form, rollNumber: e.target.value })} />
            {errors.rollNumber && <span className="field-error">{errors.rollNumber}</span>}
          </div>
          <div><button className="btn">Add to batch</button></div>
        </div>
      </form>
    </section>
  );
}

import { useEffect, useState } from "react";

const empty = { title: "", description: "", dueDate: "" };

export default function TaskForm({ editing, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
    setForm(editing ? { title: editing.title, description: editing.description || "", dueDate: editing.dueDate || "" } : empty);
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setError("Task title is required"); return; }
    setError("");
    const ok = await onSubmit({ title: form.title.trim(), description: form.description.trim(), dueDate: form.dueDate || null });
    if (ok && !editing) setForm(empty);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid-form">
        <div className="field">
          <label htmlFor="title">Title *</label>
          <input id="title" name="title" value={form.title} onChange={change} placeholder="e.g. Finish lab record" />
          {error && <span className="field-error">{error}</span>}
        </div>
        <div className="field">
          <label htmlFor="description">Short description</label>
          <input id="description" name="description" value={form.description} onChange={change} />
        </div>
        <div className="field">
          <label htmlFor="dueDate">Due date</label>
          <input id="dueDate" name="dueDate" type="date" value={form.dueDate} onChange={change} />
        </div>
      </div>
      <div className="btn-row" style={{ marginTop: 14 }}>
        <button className="btn" disabled={saving}>{editing ? "Update Task" : "Add Task"}</button>
        {editing && <button type="button" className="btn secondary" onClick={onCancel}>Cancel edit</button>}
      </div>
    </form>
  );
}

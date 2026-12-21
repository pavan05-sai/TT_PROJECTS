import { useEffect, useState } from "react";

export const STATUSES = [
  { value: "NOT_STARTED", label: "Not Started", cls: "grey" },
  { value: "IN_PROGRESS", label: "In Progress", cls: "amber" },
  { value: "COMPLETED", label: "Completed", cls: "green" },
];
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const empty = () => ({ name: "", description: "", startDate: today(), deadline: "", status: "NOT_STARTED" });

export default function ProjectForm({ editing, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(empty());
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setErrors({});
    setForm(editing ? { name: editing.name, description: editing.description || "", startDate: editing.startDate, deadline: editing.deadline, status: editing.status } : empty());
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Project name is required";
    if (!form.startDate) err.startDate = "Start date is required";
    if (!form.deadline) err.deadline = "Deadline is required";
    else if (form.startDate && form.deadline < form.startDate) err.deadline = "Deadline cannot be before the start date";
    setErrors(err);
    if (Object.keys(err).length) return;
    const ok = await onSubmit({ ...form, name: form.name.trim(), description: form.description.trim() });
    if (ok && !editing) setForm(empty());
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid-form">
        <div className="field">
          <label htmlFor="name">Project name</label>
          <input id="name" name="name" value={form.name} onChange={change} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="startDate">Start date</label>
          <input id="startDate" name="startDate" type="date" value={form.startDate} onChange={change} />
          {errors.startDate && <span className="field-error">{errors.startDate}</span>}
        </div>
        <div className="field">
          <label htmlFor="deadline">Deadline</label>
          <input id="deadline" name="deadline" type="date" value={form.deadline} min={form.startDate} onChange={change} />
          {errors.deadline && <span className="field-error">{errors.deadline}</span>}
        </div>
        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={change}>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" value={form.description} onChange={change} />
      </div>
      <div className="btn-row" style={{ marginTop: 14 }}>
        <button className="btn" disabled={saving}>{editing ? "Update Project" : "Add Project"}</button>
        {editing && <button type="button" className="btn secondary" onClick={onCancel}>Cancel edit</button>}
      </div>
    </form>
  );
}

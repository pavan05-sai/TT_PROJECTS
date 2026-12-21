import { useState } from "react";

export const CATEGORIES = [
  ["ACADEMIC", "Academic"], ["HOSTEL", "Hostel"], ["INFRASTRUCTURE", "Infrastructure"],
  ["IT_SUPPORT", "IT support"], ["ADMINISTRATION", "Administration"], ["OTHER", "Other"],
];
const empty = { title: "", description: "", category: "ACADEMIC" };

export default function ComplaintForm({ onSubmit, saving }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.title.trim()) err.title = "Title is required";
    if (!form.description.trim()) err.description = "Description is required";
    setErrors(err);
    if (Object.keys(err).length) return;
    const ok = await onSubmit({ title: form.title.trim(), description: form.description.trim(), category: form.category });
    if (ok) setForm(empty);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid-form">
        <div className="field">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" value={form.title} onChange={change} />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={form.category} onChange={change}>
            {CATEGORIES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" value={form.description} onChange={change} />
        {errors.description && <span className="field-error">{errors.description}</span>}
      </div>
      <div style={{ marginTop: 14 }}><button className="btn" disabled={saving}>Submit Complaint</button></div>
    </form>
  );
}

import { useState } from "react";

export default function StudentForm({ onSubmit, saving }) {
  const [form, setForm] = useState({ name: "", rollNumber: "" });
  const [errors, setErrors] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!form.rollNumber.trim()) err.rollNumber = "Roll number is required";
    setErrors(err);
    if (Object.keys(err).length) return;
    const ok = await onSubmit({ name: form.name.trim(), rollNumber: form.rollNumber.trim() });
    if (ok) setForm({ name: "", rollNumber: "" });
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid-form">
        <div className="field">
          <label htmlFor="sname">Student name</label>
          <input id="sname" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="sroll">Roll number</label>
          <input id="sroll" value={form.rollNumber} onChange={(e) => setForm({ ...form, rollNumber: e.target.value })} />
          {errors.rollNumber && <span className="field-error">{errors.rollNumber}</span>}
        </div>
        <div><button className="btn" disabled={saving}>Add Student</button></div>
      </div>
    </form>
  );
}

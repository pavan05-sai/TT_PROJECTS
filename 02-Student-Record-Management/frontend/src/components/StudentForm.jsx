import { useEffect, useState } from "react";

const empty = { name: "", rollNumber: "", branch: "", marks: "" };
export const BRANCHES = ["CSE", "AIML", "AI&DS", "IT", "ECE", "EEE", "MECH", "CIVIL"];

export default function StudentForm({ editing, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setErrors({});
    setForm(editing ? { name: editing.name, rollNumber: editing.rollNumber, branch: editing.branch, marks: editing.marks } : empty);
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!form.rollNumber.trim()) err.rollNumber = "Roll number is required";
    if (!form.branch.trim()) err.branch = "Branch is required";
    const m = Number(form.marks);
    if (form.marks === "" || !Number.isInteger(m) || m < 0 || m > 100) err.marks = "Marks must be a whole number between 0 and 100";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const ok = await onSubmit({ ...form, name: form.name.trim(), rollNumber: form.rollNumber.trim(), branch: form.branch.trim(), marks: Number(form.marks) });
    if (ok && !editing) setForm(empty);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid-form">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={change} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="rollNumber">Roll number</label>
          <input id="rollNumber" name="rollNumber" value={form.rollNumber} onChange={change} placeholder="e.g. 22CS101" />
          {errors.rollNumber && <span className="field-error">{errors.rollNumber}</span>}
        </div>
        <div className="field">
          <label htmlFor="branch">Branch</label>
          <input id="branch" name="branch" list="branches" value={form.branch} onChange={change} />
          <datalist id="branches">{BRANCHES.map((b) => <option key={b} value={b} />)}</datalist>
          {errors.branch && <span className="field-error">{errors.branch}</span>}
        </div>
        <div className="field">
          <label htmlFor="marks">Marks (0-100)</label>
          <input id="marks" name="marks" type="number" min="0" max="100" value={form.marks} onChange={change} />
          {errors.marks && <span className="field-error">{errors.marks}</span>}
        </div>
      </div>
      <div className="btn-row" style={{ marginTop: 14 }}>
        <button className="btn" disabled={saving}>{editing ? "Update Student" : "Add Student"}</button>
        {editing && <button type="button" className="btn secondary" onClick={onCancel}>Cancel edit</button>}
      </div>
    </form>
  );
}

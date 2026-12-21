import { useEffect, useState } from "react";

export const STATUSES = [
  { value: "APPLIED", label: "Applied", cls: "blue" },
  { value: "INTERVIEW", label: "Interview", cls: "amber" },
  { value: "SELECTED", label: "Selected", cls: "green" },
  { value: "REJECTED", label: "Rejected", cls: "red" },
];
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const empty = () => ({ companyName: "", jobRole: "", applicationDate: today(), status: "APPLIED" });

export default function JobForm({ editing, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(empty());
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setErrors({});
    setForm(editing ? { companyName: editing.companyName, jobRole: editing.jobRole, applicationDate: editing.applicationDate, status: editing.status } : empty());
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.companyName.trim()) err.companyName = "Company name is required";
    if (!form.jobRole.trim()) err.jobRole = "Job role is required";
    if (!form.applicationDate) err.applicationDate = "Application date is required";
    else if (form.applicationDate > today()) err.applicationDate = "Date cannot be in the future";
    setErrors(err);
    if (Object.keys(err).length) return;
    const ok = await onSubmit({ ...form, companyName: form.companyName.trim(), jobRole: form.jobRole.trim() });
    if (ok && !editing) setForm(empty());
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid-form">
        <div className="field">
          <label htmlFor="companyName">Company name</label>
          <input id="companyName" name="companyName" value={form.companyName} onChange={change} />
          {errors.companyName && <span className="field-error">{errors.companyName}</span>}
        </div>
        <div className="field">
          <label htmlFor="jobRole">Job role</label>
          <input id="jobRole" name="jobRole" value={form.jobRole} onChange={change} placeholder="e.g. Java Developer" />
          {errors.jobRole && <span className="field-error">{errors.jobRole}</span>}
        </div>
        <div className="field">
          <label htmlFor="applicationDate">Application date</label>
          <input id="applicationDate" name="applicationDate" type="date" max={today()} value={form.applicationDate} onChange={change} />
          {errors.applicationDate && <span className="field-error">{errors.applicationDate}</span>}
        </div>
        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={change}>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>
      <div className="btn-row" style={{ marginTop: 14 }}>
        <button className="btn" disabled={saving}>{editing ? "Update Application" : "Add Application"}</button>
        {editing && <button type="button" className="btn secondary" onClick={onCancel}>Cancel edit</button>}
      </div>
    </form>
  );
}

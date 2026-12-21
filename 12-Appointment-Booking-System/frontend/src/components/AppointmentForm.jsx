import { useEffect, useState } from "react";

const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const empty = () => ({ studentName: "", date: today(), time: "10:00", purpose: "" });

export default function AppointmentForm({ editing, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(empty());
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setErrors({});
    setForm(editing ? { studentName: editing.studentName, date: editing.appointmentDate, time: editing.appointmentTime.slice(0, 5), purpose: editing.purpose || "" } : empty());
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.studentName.trim()) err.studentName = "Student name is required";
    if (!form.date) err.date = "Date is required";
    if (!form.time) err.time = "Time is required";
    if (form.date && form.time && new Date(`${form.date}T${form.time}`) < new Date()) err.time = "Date and time cannot be in the past";
    setErrors(err);
    if (Object.keys(err).length) return;
    const ok = await onSubmit({ studentName: form.studentName.trim(), date: form.date, time: form.time, purpose: form.purpose.trim() });
    if (ok && !editing) setForm(empty());
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid-form">
        <div className="field">
          <label htmlFor="studentName">Student name</label>
          <input id="studentName" name="studentName" value={form.studentName} onChange={change} />
          {errors.studentName && <span className="field-error">{errors.studentName}</span>}
        </div>
        <div className="field">
          <label htmlFor="date">Date</label>
          <input id="date" name="date" type="date" min={today()} value={form.date} onChange={change} />
          {errors.date && <span className="field-error">{errors.date}</span>}
        </div>
        <div className="field">
          <label htmlFor="time">Time</label>
          <input id="time" name="time" type="time" value={form.time} onChange={change} />
          {errors.time && <span className="field-error">{errors.time}</span>}
        </div>
        <div className="field">
          <label htmlFor="purpose">Purpose (optional)</label>
          <input id="purpose" name="purpose" value={form.purpose} onChange={change} />
        </div>
      </div>
      <div className="btn-row" style={{ marginTop: 14 }}>
        <button className="btn" disabled={saving}>{editing ? "Update Appointment" : "Book Appointment"}</button>
        {editing && <button type="button" className="btn secondary" onClick={onCancel}>Cancel edit</button>}
      </div>
    </form>
  );
}

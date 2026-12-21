import { useState } from "react";

const empty = { name: "", eventDate: "", venue: "", description: "" };

export default function EventForm({ onSubmit, saving }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Event name is required";
    if (!form.eventDate) err.eventDate = "Date is required";
    if (!form.venue.trim()) err.venue = "Venue is required";
    setErrors(err);
    if (Object.keys(err).length) return;
    const ok = await onSubmit({ name: form.name.trim(), eventDate: form.eventDate, venue: form.venue.trim(), description: form.description.trim() });
    if (ok) setForm(empty);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid-form">
        <div className="field">
          <label htmlFor="ename">Event name</label>
          <input id="ename" name="name" value={form.name} onChange={change} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="edate">Date</label>
          <input id="edate" name="eventDate" type="date" value={form.eventDate} onChange={change} />
          {errors.eventDate && <span className="field-error">{errors.eventDate}</span>}
        </div>
        <div className="field">
          <label htmlFor="evenue">Venue</label>
          <input id="evenue" name="venue" value={form.venue} onChange={change} />
          {errors.venue && <span className="field-error">{errors.venue}</span>}
        </div>
        <div className="field">
          <label htmlFor="edesc">Short description</label>
          <input id="edesc" name="description" value={form.description} onChange={change} />
        </div>
      </div>
      <div style={{ marginTop: 14 }}><button className="btn" disabled={saving}>Add Event</button></div>
    </form>
  );
}

import { useEffect, useState } from "react";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;
const PHONE = /^[+]?[0-9][0-9 -]{6,14}$/;
const empty = { name: "", phone: "", email: "" };

export default function ContactForm({ editing, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setErrors({});
    setForm(editing ? { name: editing.name, phone: editing.phone, email: editing.email } : empty);
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!form.phone.trim()) err.phone = "Phone number is required";
    else if (!PHONE.test(form.phone.trim())) err.phone = "Enter a valid phone number (7-15 digits, optional +)";
    if (!form.email.trim()) err.email = "Email is required";
    else if (!EMAIL.test(form.email.trim())) err.email = "Enter a valid email address";
    setErrors(err);
    if (Object.keys(err).length) return;
    const ok = await onSubmit({ name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim() });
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
          <label htmlFor="phone">Phone number</label>
          <input id="phone" name="phone" value={form.phone} onChange={change} placeholder="+91 98765 43210" />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={change} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
      </div>
      <div className="btn-row" style={{ marginTop: 14 }}>
        <button className="btn" disabled={saving}>{editing ? "Update Contact" : "Add Contact"}</button>
        {editing && <button type="button" className="btn secondary" onClick={onCancel}>Cancel edit</button>}
      </div>
    </form>
  );
}

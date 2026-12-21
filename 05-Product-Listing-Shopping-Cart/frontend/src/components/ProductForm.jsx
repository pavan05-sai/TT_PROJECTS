import { useState } from "react";

export default function ProductForm({ onSubmit, saving }) {
  const [form, setForm] = useState({ name: "", price: "" });
  const [errors, setErrors] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (form.price === "" || Number(form.price) <= 0) err.price = "Price must be greater than 0";
    setErrors(err);
    if (Object.keys(err).length) return;
    const ok = await onSubmit({ name: form.name.trim(), price: Number(form.price) });
    if (ok) setForm({ name: "", price: "" });
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid-form">
        <div className="field">
          <label htmlFor="pname">Product name</label>
          <input id="pname" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="pprice">Price (₹)</label>
          <input id="pprice" type="number" step="0.01" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          {errors.price && <span className="field-error">{errors.price}</span>}
        </div>
        <div><button className="btn" disabled={saving}>Add Product</button></div>
      </div>
    </form>
  );
}

import { useEffect, useState } from "react";

const empty = { productId: "", name: "", price: "", quantity: "" };

export default function ProductForm({ editing, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setErrors({});
    setForm(editing ? { productId: editing.productId, name: editing.name, price: editing.price, quantity: editing.quantity } : empty);
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.productId.trim()) err.productId = "Product ID is required";
    if (!form.name.trim()) err.name = "Name is required";
    if (form.price === "" || Number(form.price) < 0) err.price = "Price cannot be negative";
    const q = Number(form.quantity);
    if (form.quantity === "" || !Number.isInteger(q) || q < 0) err.quantity = "Quantity must be a whole number, 0 or more";
    setErrors(err);
    if (Object.keys(err).length) return;
    const ok = await onSubmit({ productId: form.productId.trim(), name: form.name.trim(), price: Number(form.price), quantity: q });
    if (ok && !editing) setForm(empty);
  };

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} value={form[name]} onChange={change} {...props} />
      {errors[name] && <span className="field-error">{errors[name]}</span>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid-form">
        {field("productId", "Product ID", { placeholder: "e.g. P001" })}
        {field("name", "Product name")}
        {field("price", "Price (₹)", { type: "number", step: "0.01", min: "0" })}
        {field("quantity", "Quantity in stock", { type: "number", min: "0", step: "1" })}
      </div>
      <div className="btn-row" style={{ marginTop: 14 }}>
        <button className="btn" disabled={saving}>{editing ? "Update Product" : "Add Product"}</button>
        {editing && <button type="button" className="btn secondary" onClick={onCancel}>Cancel edit</button>}
      </div>
    </form>
  );
}

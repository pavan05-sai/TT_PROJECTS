import { useState } from "react";

const empty = { destination: "", days: "", travellers: "", travelCost: "", accommodationCost: "", foodCost: "" };

/** Validates the form and returns a clean request object (or null). */
export function toRequest(form, setErrors) {
  const err = {};
  if (!form.destination.trim()) err.destination = "Destination is required";
  const days = Number(form.days), trav = Number(form.travellers);
  if (!Number.isInteger(days) || days < 1) err.days = "Days must be a whole number greater than 0";
  if (!Number.isInteger(trav) || trav < 1) err.travellers = "Travellers must be a whole number greater than 0";
  for (const [k, label] of [["travelCost", "Travel"], ["accommodationCost", "Accommodation"], ["foodCost", "Food"]]) {
    if (form[k] === "" || Number(form[k]) < 0) err[k] = `${label} expense cannot be negative`;
  }
  setErrors(err);
  if (Object.keys(err).length) return null;
  return { destination: form.destination.trim(), days, travellers: trav, travelCost: Number(form.travelCost), accommodationCost: Number(form.accommodationCost), foodCost: Number(form.foodCost) };
}

export default function TripForm({ onCalculate, onSave, busy }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} value={form[name]} onChange={change} {...props} />
      {errors[name] && <span className="field-error">{errors[name]}</span>}
    </div>
  );

  const calc = (e) => { e.preventDefault(); const r = toRequest(form, setErrors); if (r) onCalculate(r); };
  const save = async () => { const r = toRequest(form, setErrors); if (r && (await onSave(r))) setForm(empty); };

  return (
    <form onSubmit={calc} noValidate>
      <div className="grid-form">
        {field("destination", "Destination", { placeholder: "e.g. Goa" })}
        {field("days", "Number of days", { type: "number", min: "1", step: "1" })}
        {field("travellers", "Number of travellers", { type: "number", min: "1", step: "1" })}
        {field("travelCost", "Travel expense (₹)", { type: "number", min: "0", step: "0.01" })}
        {field("accommodationCost", "Accommodation expense (₹)", { type: "number", min: "0", step: "0.01" })}
        {field("foodCost", "Food expense (₹)", { type: "number", min: "0", step: "0.01" })}
      </div>
      <div className="btn-row" style={{ marginTop: 14 }}>
        <button className="btn" disabled={busy}>Calculate</button>
        <button type="button" className="btn secondary" disabled={busy} onClick={save}>Save trip</button>
      </div>
    </form>
  );
}

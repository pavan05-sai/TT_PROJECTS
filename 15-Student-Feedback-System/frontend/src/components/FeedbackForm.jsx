import { useState } from "react";

const empty = { studentName: "", courseName: "", rating: "5", comments: "" };

export default function FeedbackForm({ onSubmit, saving }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.studentName.trim()) err.studentName = "Student name is required";
    if (!form.courseName.trim()) err.courseName = "Course name is required";
    const r = Number(form.rating);
    if (!Number.isInteger(r) || r < 1 || r > 5) err.rating = "Rating must be a whole number from 1 to 5";
    setErrors(err);
    if (Object.keys(err).length) return;
    const ok = await onSubmit({ studentName: form.studentName.trim(), courseName: form.courseName.trim(), rating: r, comments: form.comments.trim() });
    if (ok) setForm(empty);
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
          <label htmlFor="courseName">Course / session</label>
          <input id="courseName" name="courseName" value={form.courseName} onChange={change} />
          {errors.courseName && <span className="field-error">{errors.courseName}</span>}
        </div>
        <div className="field">
          <label htmlFor="rating">Rating</label>
          <select id="rating" name="rating" value={form.rating} onChange={change}>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)} ({n})</option>)}
          </select>
          {errors.rating && <span className="field-error">{errors.rating}</span>}
        </div>
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="comments">Comments</label>
        <textarea id="comments" name="comments" value={form.comments} onChange={change} placeholder="What went well? What can be improved?" />
      </div>
      <div style={{ marginTop: 14 }}><button className="btn" disabled={saving}>Submit Feedback</button></div>
    </form>
  );
}

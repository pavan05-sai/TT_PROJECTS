import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { createCourse, deleteCourse, fetchCourses } from "../api/courseApi";
import Notice from "../components/Notice.jsx";

export default function CoursesPage({ version, onChanged }) {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ name: "", durationWeeks: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try { setCourses(await fetchCourses()); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load, version]);

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Course name is required";
    const d = Number(form.durationWeeks);
    if (!Number.isInteger(d) || d < 1) err.durationWeeks = "Duration must be a whole number of weeks (1 or more)";
    setErrors(err);
    if (Object.keys(err).length) return;
    setSaving(true);
    try {
      await createCourse({ name: form.name.trim(), durationWeeks: d });
      setNotice({ type: "success", text: "Course added" });
      setForm({ name: "", durationWeeks: "" });
      await load();
      onChanged();
    } catch (e2) { setNotice({ type: "error", text: errorMessage(e2) }); }
    finally { setSaving(false); }
  };

  const remove = async (c) => {
    if (!window.confirm(`Delete course "${c.name}"?`)) return;
    try { await deleteCourse(c.id); setNotice({ type: "success", text: "Course deleted" }); await load(); onChanged(); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <section className="card">
        <h2>Add course</h2>
        <form onSubmit={submit} noValidate>
          <div className="grid-form">
            <div className="field">
              <label htmlFor="cname">Course name</label>
              <input id="cname" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="cdur">Duration (weeks)</label>
              <input id="cdur" type="number" min="1" value={form.durationWeeks} onChange={(e) => setForm({ ...form, durationWeeks: e.target.value })} />
              {errors.durationWeeks && <span className="field-error">{errors.durationWeeks}</span>}
            </div>
            <div><button className="btn" disabled={saving}>Add Course</button></div>
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Available courses</h2>
        {loading ? <div className="loading">Loading courses…</div> : courses.length === 0 ? (
          <div className="empty">No courses yet. Add the first course above.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Course</th><th>Duration</th><th>Registrations</th><th /></tr></thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.id}>
                    <td><strong>{c.name}</strong></td><td>{c.durationWeeks} weeks</td>
                    <td><span className="badge blue">{c.registrations}</span></td>
                    <td><button className="btn small danger" onClick={() => remove(c)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

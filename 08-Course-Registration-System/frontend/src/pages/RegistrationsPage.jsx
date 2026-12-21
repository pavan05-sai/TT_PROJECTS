import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { cancelRegistration, fetchCourses, fetchRegistrations, registerStudent } from "../api/courseApi";
import Notice from "../components/Notice.jsx";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

export default function RegistrationsPage({ version, onChanged }) {
  const [courses, setCourses] = useState([]);
  const [regs, setRegs] = useState([]);
  const [form, setForm] = useState({ studentName: "", email: "", courseId: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [c, r] = await Promise.all([fetchCourses(), fetchRegistrations()]);
      setCourses(c);
      setRegs(r);
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load, version]);

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.studentName.trim()) err.studentName = "Name is required";
    if (!form.email.trim()) err.email = "Email is required";
    else if (!EMAIL.test(form.email.trim())) err.email = "Enter a valid email address";
    if (!form.courseId) err.courseId = "Please select a course";
    setErrors(err);
    if (Object.keys(err).length) return;
    setSaving(true);
    try {
      const res = await registerStudent({ studentName: form.studentName.trim(), email: form.email.trim(), courseId: Number(form.courseId) });
      setNotice({ type: "success", text: `${res.message} (Registration #${res.id})` });
      setForm({ studentName: "", email: "", courseId: "" });
      await load();
      onChanged();
    } catch (e2) { setNotice({ type: "error", text: errorMessage(e2) }); }
    finally { setSaving(false); }
  };

  const cancel = async (r) => {
    if (!window.confirm(`Cancel the registration of ${r.studentName} for ${r.courseName}?`)) return;
    try { await cancelRegistration(r.id); setNotice({ type: "success", text: "Registration cancelled" }); await load(); onChanged(); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <section className="card">
        <h2>Register a student</h2>
        {courses.length === 0 && !loading ? <div className="empty">Add a course first (Courses tab).</div> : (
          <form onSubmit={submit} noValidate>
            <div className="grid-form">
              <div className="field">
                <label htmlFor="rname">Student name</label>
                <input id="rname" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} />
                {errors.studentName && <span className="field-error">{errors.studentName}</span>}
              </div>
              <div className="field">
                <label htmlFor="remail">Email</label>
                <input id="remail" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
              <div className="field">
                <label htmlFor="rcourse">Course</label>
                <select id="rcourse" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
                  <option value="">Select a course</option>
                  {courses.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.durationWeeks} weeks)</option>)}
                </select>
                {errors.courseId && <span className="field-error">{errors.courseId}</span>}
              </div>
              <div><button className="btn" disabled={saving}>Register</button></div>
            </div>
          </form>
        )}
      </section>

      <section className="card">
        <h2>Registrations</h2>
        {loading ? <div className="loading">Loading registrations…</div> : regs.length === 0 ? (
          <div className="empty">No registrations yet.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>#</th><th>Student</th><th>Email</th><th>Course</th><th>Registered</th><th /></tr></thead>
              <tbody>
                {regs.map((r) => (
                  <tr key={r.id}>
                    <td>{r.id}</td><td>{r.studentName}</td><td>{r.email}</td>
                    <td><span className="badge blue">{r.courseName}</span></td>
                    <td>{String(r.registeredAt).replace("T", " ").slice(0, 16)}</td>
                    <td><button className="btn small danger" onClick={() => cancel(r)}>Cancel</button></td>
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

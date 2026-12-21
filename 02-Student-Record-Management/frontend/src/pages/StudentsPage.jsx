import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { createStudent, deleteStudent, fetchStats, searchStudents, updateStudent } from "../api/studentApi";
import Notice from "../components/Notice.jsx";
import StudentForm from "../components/StudentForm.jsx";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({ totalStudents: 0, averageMarks: 0 });
  const [query, setQuery] = useState("");
  const [applied, setApplied] = useState("");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [list, st] = await Promise.all([searchStudents(applied), fetchStats()]);
      setStudents(list);
      setStats(st);
    } catch (err) {
      setNotice({ type: "error", text: errorMessage(err) });
    } finally {
      setLoading(false);
    }
  }, [applied]);

  useEffect(() => { load(); }, [load]);

  const save = async (data) => {
    setSaving(true);
    try {
      if (editing) {
        await updateStudent(editing.id, data);
        setNotice({ type: "success", text: "Student updated" });
        setEditing(null);
      } else {
        await createStudent(data);
        setNotice({ type: "success", text: "Student added" });
      }
      await load();
      return true;
    } catch (err) {
      setNotice({ type: "error", text: errorMessage(err) });
      return false;
    } finally {
      setSaving(false);
    }
  };

  const remove = async (s) => {
    if (!window.confirm(`Delete ${s.name} (${s.rollNumber})?`)) return;
    try {
      await deleteStudent(s.id);
      setNotice({ type: "success", text: "Student deleted" });
      if (editing?.id === s.id) setEditing(null);
      await load();
    } catch (err) {
      setNotice({ type: "error", text: errorMessage(err) });
    }
  };

  const search = (e) => { e.preventDefault(); setApplied(query.trim()); };
  const clear = () => { setQuery(""); setApplied(""); };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <div className="grid" style={{ marginBottom: 18 }}>
        <div className="stat"><div className="label">Total students registered</div><div className="value">{stats.totalStudents}</div></div>
        <div className="stat"><div className="label">Average marks</div><div className="value">{stats.averageMarks}</div></div>
      </div>

      <section className="card">
        <h2>{editing ? "Edit student" : "Add student"}</h2>
        <StudentForm editing={editing} onSubmit={save} onCancel={() => setEditing(null)} saving={saving} />
      </section>

      <section className="card">
        <form className="toolbar" onSubmit={search}>
          <h2 style={{ margin: 0 }}>Students</h2>
          <span className="spacer" />
          <input placeholder="Search by roll number" value={query} onChange={(e) => setQuery(e.target.value)} />
          <button className="btn">Search</button>
          {applied && <button type="button" className="btn secondary" onClick={clear}>Show all</button>}
        </form>
        {loading ? <div className="loading">Loading…</div> : students.length === 0 ? (
          <div className="empty">{applied ? `No student found with roll number "${applied}".` : "No students yet. Add the first student above."}</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Roll no.</th><th>Name</th><th>Branch</th><th className="num">Marks</th><th>Actions</th></tr></thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td><strong>{s.rollNumber}</strong></td><td>{s.name}</td><td>{s.branch}</td>
                    <td className="num"><span className={`badge ${s.marks >= 75 ? "green" : s.marks >= 40 ? "amber" : "red"}`}>{s.marks}</span></td>
                    <td className="btn-row">
                      <button className="btn small secondary" onClick={() => { setEditing(s); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                      <button className="btn small danger" onClick={() => remove(s)}>Delete</button>
                    </td>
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

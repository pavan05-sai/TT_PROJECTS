import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { changeAttendance, clearAttendance, createStudent, deleteStudent, fetchAttendance, markAttendance } from "../api/attendanceApi";
import Notice from "../components/Notice.jsx";
import StudentForm from "../components/StudentForm.jsx";

const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export default function AttendancePage() {
  const [date, setDate] = useState(today());
  const [sheet, setSheet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    if (!date) return;
    setLoading(true);
    try { setSheet(await fetchAttendance(date)); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, [date]);

  useEffect(() => { load(); }, [load]);

  const addStudent = async (data) => {
    setSaving(true);
    try {
      await createStudent(data);
      setNotice({ type: "success", text: "Student added" });
      await load();
      return true;
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); return false; }
    finally { setSaving(false); }
  };

  const mark = async (row, status) => {
    try {
      if (row.attendanceId) await changeAttendance(row.attendanceId, status);
      else await markAttendance(row.studentId, date, status);
      setNotice({ type: "success", text: `${row.name} marked ${status === "PRESENT" ? "Present" : "Absent"} on ${date}` });
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    await load();
  };

  const clearMark = async (row) => {
    try { await clearAttendance(row.attendanceId); setNotice({ type: "success", text: "Attendance record removed" }); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    await load();
  };

  const removeStudent = async (row) => {
    if (!window.confirm(`Delete ${row.name} and all of their attendance records?`)) return;
    try { await deleteStudent(row.studentId); setNotice({ type: "success", text: "Student deleted" }); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    await load();
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <section className="card">
        <h2>Add student</h2>
        <StudentForm onSubmit={addStudent} saving={saving} />
      </section>

      <section className="card">
        <div className="toolbar">
          <h2 style={{ margin: 0 }}>Attendance sheet</h2>
          <span className="spacer" />
          <label htmlFor="date" className="muted">Date</label>
          <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>

        <div className="grid" style={{ marginBottom: 14 }}>
          <div className="stat"><div className="label">Present</div><div className="value" style={{ color: "var(--ok)" }}>{sheet?.present ?? 0}</div></div>
          <div className="stat"><div className="label">Absent</div><div className="value" style={{ color: "var(--bad)" }}>{sheet?.absent ?? 0}</div></div>
          <div className="stat"><div className="label">Not marked</div><div className="value">{sheet?.notMarked ?? 0}</div></div>
          <div className="stat"><div className="label">Total students</div><div className="value">{sheet?.totalStudents ?? 0}</div></div>
        </div>

        {loading ? <div className="loading">Loading attendance for {date}…</div> : !sheet || sheet.rows.length === 0 ? (
          <div className="empty">No students yet. Add students above to start taking attendance.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Roll no.</th><th>Name</th><th>Status on {date}</th><th>Mark</th><th /></tr></thead>
              <tbody>
                {sheet.rows.map((r) => (
                  <tr key={r.studentId}>
                    <td><strong>{r.rollNumber}</strong></td>
                    <td>{r.name}</td>
                    <td>
                      {r.status ? <span className={`badge ${r.status === "PRESENT" ? "green" : "red"}`}>{r.status === "PRESENT" ? "Present" : "Absent"}</span>
                        : <span className="badge grey">Not marked</span>}
                    </td>
                    <td className="btn-row">
                      <button className="btn small" disabled={r.status === "PRESENT"} onClick={() => mark(r, "PRESENT")}>Present</button>
                      <button className="btn small danger" disabled={r.status === "ABSENT"} onClick={() => mark(r, "ABSENT")}>Absent</button>
                      {r.attendanceId && <button className="btn small secondary" onClick={() => clearMark(r)}>Clear</button>}
                    </td>
                    <td><button className="btn small secondary" onClick={() => removeStudent(r)} aria-label="Delete student">🗑</button></td>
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

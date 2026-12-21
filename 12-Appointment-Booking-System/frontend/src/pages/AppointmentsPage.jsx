import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { createAppointment, deleteAppointment, fetchAppointments, setAppointmentStatus, updateAppointment } from "../api/appointmentApi";
import AppointmentForm from "../components/AppointmentForm.jsx";
import Notice from "../components/Notice.jsx";

const STATUS = {
  BOOKED: { label: "Booked", cls: "blue" },
  COMPLETED: { label: "Completed", cls: "green" },
  CANCELLED: { label: "Cancelled", cls: "red" },
};

export default function AppointmentsPage() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try { setItems(await fetchAppointments(filter)); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const save = async (data) => {
    setSaving(true);
    try {
      if (editing) {
        await updateAppointment(editing.id, data);
        setNotice({ type: "success", text: "Appointment updated" });
        setEditing(null);
      } else {
        await createAppointment(data);
        setNotice({ type: "success", text: `Appointment booked for ${data.date} at ${data.time}` });
      }
      await load();
      return true;
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); return false; }
    finally { setSaving(false); }
  };

  const changeStatus = async (a, status) => {
    try {
      await setAppointmentStatus(a.id, status);
      setNotice({ type: "success", text: `Appointment ${STATUS[status].label.toLowerCase()}` });
      await load();
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  const remove = async (a) => {
    if (!window.confirm(`Delete the appointment of ${a.studentName}?`)) return;
    try {
      await deleteAppointment(a.id);
      setNotice({ type: "success", text: "Appointment deleted" });
      if (editing?.id === a.id) setEditing(null);
      await load();
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <section className="card">
        <h2>{editing ? "Edit appointment" : "Book an appointment"}</h2>
        <AppointmentForm editing={editing} onSubmit={save} onCancel={() => setEditing(null)} saving={saving} />
      </section>

      <section className="card">
        <div className="toolbar">
          <h2 style={{ margin: 0 }}>Appointments</h2>
          <span className="spacer" />
          <label htmlFor="filter" className="muted">Show</label>
          <select id="filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All</option>
            {Object.entries(STATUS).map(([v, s]) => <option key={v} value={v}>{s.label}</option>)}
          </select>
        </div>
        {loading ? <div className="loading">Loading appointments…</div> : items.length === 0 ? (
          <div className="empty">No appointments {filter ? `with status ${STATUS[filter].label.toLowerCase()}` : "booked yet"}.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Time</th><th>Student</th><th>Purpose</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {items.map((a) => (
                  <tr key={a.id} className={a.status === "CANCELLED" ? "row-done" : ""}>
                    <td>{a.appointmentDate}</td><td>{a.appointmentTime.slice(0, 5)}</td>
                    <td className="title"><strong>{a.studentName}</strong></td><td>{a.purpose || <span className="muted">-</span>}</td>
                    <td><span className={`badge ${STATUS[a.status].cls}`}>{STATUS[a.status].label}</span></td>
                    <td className="btn-row">
                      {a.status === "BOOKED" && <>
                        <button className="btn small secondary" onClick={() => { setEditing(a); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                        <button className="btn small" onClick={() => changeStatus(a, "COMPLETED")}>Complete</button>
                        <button className="btn small danger" onClick={() => changeStatus(a, "CANCELLED")}>Cancel</button>
                      </>}
                      {a.status === "CANCELLED" && <button className="btn small" onClick={() => changeStatus(a, "BOOKED")}>Re-book</button>}
                      <button className="btn small secondary" onClick={() => remove(a)} aria-label="Delete appointment">🗑</button>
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

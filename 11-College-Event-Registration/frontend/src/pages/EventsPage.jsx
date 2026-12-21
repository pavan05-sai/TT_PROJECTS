import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { createEvent, deleteEvent, fetchEvents } from "../api/eventApi";
import EventDetails from "../components/EventDetails.jsx";
import EventForm from "../components/EventForm.jsx";
import Notice from "../components/Notice.jsx";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    try { setEvents(await fetchEvents()); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const addEvent = async (data) => {
    setSaving(true);
    try { await createEvent(data); setNotice({ type: "success", text: "Event created" }); await load(); return true; }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); return false; }
    finally { setSaving(false); }
  };

  const remove = async (ev) => {
    if (!window.confirm(`Delete "${ev.name}" and all of its registrations?`)) return;
    try {
      await deleteEvent(ev.id);
      if (selectedId === ev.id) setSelectedId(null);
      setNotice({ type: "success", text: "Event deleted" });
      await load();
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  const selected = events.find((e) => e.id === selectedId);
  const totalRegistrations = events.reduce((sum, e) => sum + e.registrations, 0);

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <div className="grid" style={{ marginBottom: 18 }}>
        <div className="stat"><div className="label">Events</div><div className="value">{events.length}</div></div>
        <div className="stat"><div className="label">Total registrations</div><div className="value">{totalRegistrations}</div></div>
      </div>

      <section className="card">
        <h2>Add event</h2>
        <EventForm onSubmit={addEvent} saving={saving} />
      </section>

      <section className="card">
        <h2>Available events</h2>
        {loading ? <div className="loading">Loading events…</div> : events.length === 0 ? (
          <div className="empty">No events yet. Create the first event above.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Event</th><th>Date</th><th>Venue</th><th>Description</th><th className="num">Registrations</th><th /></tr></thead>
              <tbody>
                {events.map((ev) => (
                  <tr key={ev.id} style={selectedId === ev.id ? { background: "#eff6ff" } : undefined}>
                    <td><strong>{ev.name}</strong> {ev.closed && <span className="badge grey">Closed</span>}</td>
                    <td>{ev.eventDate}</td><td>{ev.venue}</td><td>{ev.description || <span className="muted">-</span>}</td>
                    <td className="num"><span className="badge blue">{ev.registrations}</span></td>
                    <td className="btn-row">
                      <button className="btn small" onClick={() => setSelectedId(ev.id)}>{ev.closed ? "View participants" : "Register / View"}</button>
                      <button className="btn small danger" onClick={() => remove(ev)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selected && <EventDetails key={selected.id} event={selected} onChanged={load} notify={setNotice} />}
    </>
  );
}

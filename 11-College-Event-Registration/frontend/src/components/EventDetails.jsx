import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { fetchParticipants, registerParticipant, removeParticipant } from "../api/eventApi";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

/** Registration form + participant list for ONE selected event. */
export default function EventDetails({ event, onChanged, notify }) {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ participantName: "", email: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try { setList(await fetchParticipants(event.id)); }
    catch (err) { notify({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, [event.id, notify]);

  useEffect(() => { load(); }, [load]);

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.participantName.trim()) err.participantName = "Name is required";
    if (!form.email.trim()) err.email = "Email is required";
    else if (!EMAIL.test(form.email.trim())) err.email = "Enter a valid email address";
    setErrors(err);
    if (Object.keys(err).length) return;
    setSaving(true);
    try {
      await registerParticipant(event.id, { participantName: form.participantName.trim(), email: form.email.trim() });
      notify({ type: "success", text: `${form.participantName.trim()} registered for ${event.name}` });
      setForm({ participantName: "", email: "" });
      await load();
      onChanged();
    } catch (e2) { notify({ type: "error", text: errorMessage(e2) }); }
    finally { setSaving(false); }
  };

  const remove = async (p) => {
    if (!window.confirm(`Remove ${p.participantName} from ${event.name}?`)) return;
    try { await removeParticipant(p.id); notify({ type: "success", text: "Registration removed" }); await load(); onChanged(); }
    catch (err) { notify({ type: "error", text: errorMessage(err) }); }
  };

  return (
    <section className="card">
      <h2>{event.name} <span className="badge blue">{list.length} registered</span></h2>
      <p className="muted">📅 {event.eventDate} · 📍 {event.venue}</p>

      {event.closed ? <div className="empty">Registration is closed - this event has already taken place.</div> : (
        <form onSubmit={submit} noValidate>
          <div className="grid-form">
            <div className="field">
              <label htmlFor="pname">Participant name</label>
              <input id="pname" value={form.participantName} onChange={(e) => setForm({ ...form, participantName: e.target.value })} />
              {errors.participantName && <span className="field-error">{errors.participantName}</span>}
            </div>
            <div className="field">
              <label htmlFor="pemail">Email</label>
              <input id="pemail" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
            <div><button className="btn" disabled={saving}>Register for this event</button></div>
          </div>
        </form>
      )}

      <h3 style={{ marginTop: 18 }}>Participants of “{event.name}”</h3>
      {loading ? <div className="loading">Loading participants…</div> : list.length === 0 ? (
        <div className="empty">No one has registered for this event yet.</div>
      ) : (
        <div className="table-wrap">
          <table style={{ minWidth: 420 }}>
            <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Event</th><th>Registered</th><th /></tr></thead>
            <tbody>
              {list.map((p, i) => (
                <tr key={p.id}>
                  <td>{i + 1}</td><td>{p.participantName}</td><td>{p.email}</td>
                  <td><span className="badge blue">{p.eventName}</span></td>
                  <td>{String(p.registeredAt).replace("T", " ").slice(0, 16)}</td>
                  <td><button className="btn small danger" onClick={() => remove(p)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

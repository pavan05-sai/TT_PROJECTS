import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { createContact, deleteContact, fetchContacts, updateContact } from "../api/contactApi";
import ContactForm from "../components/ContactForm.jsx";
import Notice from "../components/Notice.jsx";

export default function ContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [query, setQuery] = useState("");
  const [applied, setApplied] = useState("");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try { setContacts(await fetchContacts(applied)); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, [applied]);

  useEffect(() => { load(); }, [load]);

  // search as you type (small delay so the backend is not called on every key)
  useEffect(() => {
    const t = setTimeout(() => setApplied(query.trim()), 300);
    return () => clearTimeout(t);
  }, [query]);

  const save = async (data) => {
    setSaving(true);
    try {
      if (editing) {
        await updateContact(editing.id, data);
        setNotice({ type: "success", text: "Contact updated" });
        setEditing(null);
      } else {
        await createContact(data);
        setNotice({ type: "success", text: "Contact saved" });
      }
      await load();
      return true;
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); return false; }
    finally { setSaving(false); }
  };

  const remove = async (c) => {
    if (!window.confirm(`Delete contact ${c.name}?`)) return;
    try {
      await deleteContact(c.id);
      setNotice({ type: "success", text: "Contact deleted" });
      if (editing?.id === c.id) setEditing(null);
      await load();
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <section className="card">
        <h2>{editing ? "Edit contact" : "Add contact"}</h2>
        <ContactForm editing={editing} onSubmit={save} onCancel={() => setEditing(null)} saving={saving} />
      </section>

      <section className="card">
        <div className="toolbar">
          <h2 style={{ margin: 0 }}>Contacts ({contacts.length})</h2>
          <span className="spacer" />
          <input placeholder="🔍 Search by name" value={query} onChange={(e) => setQuery(e.target.value)} />
          {query && <button className="btn secondary" onClick={() => setQuery("")}>Clear</button>}
        </div>
        {loading ? <div className="loading">Loading contacts…</div> : contacts.length === 0 ? (
          <div className="empty">
            {applied ? <>No contact found with the name “{applied}”. Check the spelling or add a new contact.</> : "Your contact book is empty. Add your first contact above."}
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Actions</th></tr></thead>
              <tbody>
                {contacts.map((c) => (
                  <tr key={c.id}>
                    <td><strong>{c.name}</strong></td>
                    <td><a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a></td>
                    <td><a href={`mailto:${c.email}`}>{c.email}</a></td>
                    <td className="btn-row">
                      <button className="btn small secondary" onClick={() => { setEditing(c); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                      <button className="btn small danger" onClick={() => remove(c)}>Delete</button>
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

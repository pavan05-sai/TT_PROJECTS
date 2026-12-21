import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { createProject, deleteProject, fetchProjects, fetchSummary, setProjectStatus, updateProject } from "../api/projectApi";
import Notice from "../components/Notice.jsx";
import ProjectForm, { STATUSES } from "../components/ProjectForm.jsx";

const meta = (v) => STATUSES.find((s) => s.value === v);

function deadlineText(p) {
  if (p.status === "COMPLETED") return <span className="muted">Done</span>;
  if (p.overdue) return <span className="badge red">Overdue by {Math.abs(p.daysLeft)} day(s)</span>;
  if (p.daysLeft === 0) return <span className="badge amber">Due today</span>;
  return <span className="badge blue">{p.daysLeft} day(s) left</span>;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [summary, setSummary] = useState({ total: 0, notStarted: 0, inProgress: 0, completed: 0 });
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [list, sum] = await Promise.all([fetchProjects(filter), fetchSummary()]);
      setProjects(list);
      setSummary(sum);
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
    finally { setLoading(false); }
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const save = async (data) => {
    setSaving(true);
    try {
      if (editing) {
        await updateProject(editing.id, data);
        setNotice({ type: "success", text: "Project updated" });
        setEditing(null);
      } else {
        await createProject(data);
        setNotice({ type: "success", text: "Project added" });
      }
      await load();
      return true;
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); return false; }
    finally { setSaving(false); }
  };

  const changeStatus = async (p, status) => {
    try { await setProjectStatus(p.id, status); setNotice({ type: "success", text: `"${p.name}" is now ${meta(status).label.toLowerCase()}` }); await load(); }
    catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete project "${p.name}"?`)) return;
    try {
      await deleteProject(p.id);
      setNotice({ type: "success", text: "Project deleted" });
      if (editing?.id === p.id) setEditing(null);
      await load();
    } catch (err) { setNotice({ type: "error", text: errorMessage(err) }); }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <div className="grid" style={{ marginBottom: 18 }}>
        <div className="stat"><div className="label">Total projects</div><div className="value">{summary.total}</div></div>
        <div className="stat"><div className="label">Not started</div><div className="value">{summary.notStarted}</div></div>
        <div className="stat"><div className="label">In progress</div><div className="value" style={{ color: "var(--warn)" }}>{summary.inProgress}</div></div>
        <div className="stat"><div className="label">Completed</div><div className="value" style={{ color: "var(--ok)" }}>{summary.completed}</div></div>
      </div>

      <section className="card">
        <h2>{editing ? "Edit project" : "Add project"}</h2>
        <ProjectForm editing={editing} onSubmit={save} onCancel={() => setEditing(null)} saving={saving} />
      </section>

      <section className="card">
        <div className="tabs">
          <button className={`tab ${filter === "" ? "active" : ""}`} onClick={() => setFilter("")}>All</button>
          {STATUSES.map((s) => <button key={s.value} className={`tab ${filter === s.value ? "active" : ""}`} onClick={() => setFilter(s.value)}>{s.label}</button>)}
        </div>
        {loading ? <div className="loading">Loading projects…</div> : projects.length === 0 ? (
          <div className="empty">{filter ? `No projects marked "${meta(filter).label}".` : "No projects yet. Add your first project above."}</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Project</th><th>Start</th><th>Deadline</th><th>Time</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.id}>
                    <td><strong>{p.name}</strong><div className="muted" style={{ fontSize: ".8rem" }}>{p.description}</div></td>
                    <td>{p.startDate}</td><td><strong>{p.deadline}</strong></td><td>{deadlineText(p)}</td>
                    <td>
                      <select value={p.status} onChange={(e) => changeStatus(p, e.target.value)} aria-label={`Status of ${p.name}`}>
                        {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                      </select>
                    </td>
                    <td className="btn-row">
                      <button className="btn small secondary" onClick={() => { setEditing(p); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                      <button className="btn small danger" onClick={() => remove(p)}>Delete</button>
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

import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
import { createTask, deleteTask, fetchSummary, fetchTasks, setTaskStatus, updateTask } from "../api/taskApi";
import Notice from "../components/Notice.jsx";
import TaskForm from "../components/TaskForm.jsx";

const FILTERS = [["ALL", "All"], ["PENDING", "Pending"], ["COMPLETED", "Completed"]];

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState({ total: 0, pending: 0, completed: 0, overdue: 0 });
  const [filter, setFilter] = useState("ALL");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [list, sum] = await Promise.all([fetchTasks(filter), fetchSummary()]);
      setTasks(list);
      setSummary(sum);
    } catch (err) {
      setNotice({ type: "error", text: errorMessage(err) });
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const save = async (data) => {
    setSaving(true);
    try {
      if (editing) {
        await updateTask(editing.id, data);
        setNotice({ type: "success", text: "Task updated" });
        setEditing(null);
      } else {
        await createTask(data);
        setNotice({ type: "success", text: "Task added" });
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

  const toggle = async (t) => {
    try {
      await setTaskStatus(t.id, t.status === "PENDING" ? "COMPLETED" : "PENDING");
      setNotice({ type: "success", text: t.status === "PENDING" ? "Task marked as completed" : "Task moved back to pending" });
      await load();
    } catch (err) {
      setNotice({ type: "error", text: errorMessage(err) });
    }
  };

  const remove = async (t) => {
    if (!window.confirm(`Delete task "${t.title}"?`)) return;
    try {
      await deleteTask(t.id);
      setNotice({ type: "success", text: "Task deleted" });
      if (editing?.id === t.id) setEditing(null);
      await load();
    } catch (err) {
      setNotice({ type: "error", text: errorMessage(err) });
    }
  };

  return (
    <>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <div className="grid" style={{ marginBottom: 18 }}>
        <div className="stat"><div className="label">Total</div><div className="value">{summary.total}</div></div>
        <div className="stat"><div className="label">Pending</div><div className="value">{summary.pending}</div></div>
        <div className="stat"><div className="label">Completed</div><div className="value">{summary.completed}</div></div>
        <div className="stat"><div className="label">Overdue</div><div className="value" style={{ color: summary.overdue ? "var(--bad)" : undefined }}>{summary.overdue}</div></div>
      </div>

      <section className="card">
        <h2>{editing ? "Edit task" : "Add task"}</h2>
        <TaskForm editing={editing} onSubmit={save} onCancel={() => setEditing(null)} saving={saving} />
      </section>

      <section className="card">
        <div className="tabs">
          {FILTERS.map(([v, l]) => <button key={v} className={`tab ${filter === v ? "active" : ""}`} onClick={() => setFilter(v)}>{l}</button>)}
        </div>
        {loading ? <div className="loading">Loading tasks…</div> : tasks.length === 0 ? (
          <div className="empty">No {filter === "ALL" ? "" : filter.toLowerCase() + " "}tasks to show.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Status</th><th>Title</th><th>Description</th><th>Due date</th><th>Actions</th></tr></thead>
              <tbody>
                {tasks.map((t) => (
                  <tr key={t.id} className={t.status === "COMPLETED" ? "row-done" : ""}>
                    <td>
                      <span className={`badge ${t.status === "COMPLETED" ? "green" : "amber"}`}>{t.status === "COMPLETED" ? "Completed" : "Pending"}</span>
                      {t.overdue && <> <span className="badge red">Overdue</span></>}
                    </td>
                    <td className="title"><strong>{t.title}</strong></td>
                    <td>{t.description || <span className="muted">-</span>}</td>
                    <td>{t.dueDate || <span className="muted">No date</span>}</td>
                    <td className="btn-row">
                      <button className="btn small" onClick={() => toggle(t)}>{t.status === "PENDING" ? "Mark done" : "Reopen"}</button>
                      <button className="btn small secondary" onClick={() => { setEditing(t); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                      <button className="btn small danger" onClick={() => remove(t)}>Delete</button>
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

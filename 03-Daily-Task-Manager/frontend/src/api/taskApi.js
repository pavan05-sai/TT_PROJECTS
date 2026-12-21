import api from "./client";

export const fetchTasks = (status) => api.get("/tasks", { params: status && status !== "ALL" ? { status } : {} }).then((r) => r.data);
export const fetchSummary = () => api.get("/tasks/summary").then((r) => r.data);
export const createTask = (d) => api.post("/tasks", d).then((r) => r.data);
export const updateTask = (id, d) => api.put(`/tasks/${id}`, d).then((r) => r.data);
export const setTaskStatus = (id, status) => api.patch(`/tasks/${id}/status`, { status }).then((r) => r.data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

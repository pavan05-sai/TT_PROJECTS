import api from "./client";

export const fetchProjects = (status) => api.get("/projects", { params: status ? { status } : {} }).then((r) => r.data);
export const fetchSummary = () => api.get("/projects/summary").then((r) => r.data);
export const createProject = (d) => api.post("/projects", d).then((r) => r.data);
export const updateProject = (id, d) => api.put(`/projects/${id}`, d).then((r) => r.data);
export const setProjectStatus = (id, status) => api.patch(`/projects/${id}/status`, { status }).then((r) => r.data);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

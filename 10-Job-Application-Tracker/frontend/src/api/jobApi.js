import api from "./client";

export const fetchApplications = (status) => api.get("/applications", { params: status ? { status } : {} }).then((r) => r.data);
export const fetchSummary = (status) => api.get("/applications/summary", { params: status ? { status } : {} }).then((r) => r.data);
export const createApplication = (d) => api.post("/applications", d).then((r) => r.data);
export const updateApplication = (id, d) => api.put(`/applications/${id}`, d).then((r) => r.data);
export const setApplicationStatus = (id, status) => api.patch(`/applications/${id}/status`, { status }).then((r) => r.data);
export const deleteApplication = (id) => api.delete(`/applications/${id}`);

import api from "./client";

export const fetchComplaints = (status) => api.get("/complaints", { params: status ? { status } : {} }).then((r) => r.data);
export const fetchSummary = () => api.get("/complaints/summary").then((r) => r.data);
export const trackComplaint = (code) => api.get(`/complaints/track/${encodeURIComponent(code.trim())}`).then((r) => r.data);
export const submitComplaint = (d) => api.post("/complaints", d).then((r) => r.data);
export const setComplaintStatus = (id, status) => api.patch(`/complaints/${id}/status`, { status }).then((r) => r.data);

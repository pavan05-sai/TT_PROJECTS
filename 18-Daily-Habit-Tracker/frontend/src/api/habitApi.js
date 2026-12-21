import api from "./client";

export const fetchOverview = (date) => api.get("/habits/overview", { params: { date } }).then((r) => r.data);
export const createHabit = (name) => api.post("/habits", { name }).then((r) => r.data);
export const renameHabit = (id, name) => api.put(`/habits/${id}`, { name }).then((r) => r.data);
export const deleteHabit = (id) => api.delete(`/habits/${id}`);
export const completeHabit = (id, date) => api.post(`/habits/${id}/completions`, { date }).then((r) => r.data);
export const undoHabit = (id, date) => api.delete(`/habits/${id}/completions`, { params: { date } }).then((r) => r.data);

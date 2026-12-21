import api from "./client";

export const fetchAppointments = (status) => api.get("/appointments", { params: status ? { status } : {} }).then((r) => r.data);
export const createAppointment = (d) => api.post("/appointments", d).then((r) => r.data);
export const updateAppointment = (id, d) => api.put(`/appointments/${id}`, d).then((r) => r.data);
export const setAppointmentStatus = (id, status) => api.patch(`/appointments/${id}/status`, { status }).then((r) => r.data);
export const deleteAppointment = (id) => api.delete(`/appointments/${id}`);

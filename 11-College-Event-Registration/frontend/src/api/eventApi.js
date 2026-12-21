import api from "./client";

export const fetchEvents = () => api.get("/events").then((r) => r.data);
export const createEvent = (d) => api.post("/events", d).then((r) => r.data);
export const deleteEvent = (id) => api.delete(`/events/${id}`);
export const fetchParticipants = (eventId) => api.get(`/events/${eventId}/participants`).then((r) => r.data);
export const registerParticipant = (eventId, d) => api.post(`/events/${eventId}/participants`, d).then((r) => r.data);
export const removeParticipant = (id) => api.delete(`/participants/${id}`);

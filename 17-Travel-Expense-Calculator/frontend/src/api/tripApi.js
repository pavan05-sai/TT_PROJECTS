import api from "./client";

export const fetchTrips = () => api.get("/trips").then((r) => r.data);
export const calculateTrip = (d) => api.post("/trips/calculate", d).then((r) => r.data);
export const saveTrip = (d) => api.post("/trips", d).then((r) => r.data);
export const deleteTrip = (id) => api.delete(`/trips/${id}`);

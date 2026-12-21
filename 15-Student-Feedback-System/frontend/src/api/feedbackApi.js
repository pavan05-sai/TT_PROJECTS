import api from "./client";

export const fetchFeedback = (rating) => api.get("/feedback", { params: rating ? { rating } : {} }).then((r) => r.data);
export const fetchSummary = () => api.get("/feedback/summary").then((r) => r.data);
export const submitFeedback = (d) => api.post("/feedback", d).then((r) => r.data);
export const deleteFeedback = (id) => api.delete(`/feedback/${id}`);

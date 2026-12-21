import api from "./client";

export const fetchBatches = () => api.get("/batches").then((r) => r.data);
export const createBatch = (d) => api.post("/batches", d).then((r) => r.data);
export const deleteBatch = (id) => api.delete(`/batches/${id}`);
export const addStudent = (batchId, d) => api.post(`/batches/${batchId}/students`, d).then((r) => r.data);
export const removeStudent = (id) => api.delete(`/students/${id}`);
export const searchStudents = (roll) => api.get("/students/search", { params: { roll } }).then((r) => r.data);

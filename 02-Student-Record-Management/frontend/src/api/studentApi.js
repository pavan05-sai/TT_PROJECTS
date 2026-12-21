import api from "./client";

export const fetchStudents = () => api.get("/students").then((r) => r.data);
export const searchStudents = (roll) => api.get("/students/search", { params: { roll } }).then((r) => r.data);
export const fetchStats = () => api.get("/students/stats").then((r) => r.data);
export const createStudent = (d) => api.post("/students", d).then((r) => r.data);
export const updateStudent = (id, d) => api.put(`/students/${id}`, d).then((r) => r.data);
export const deleteStudent = (id) => api.delete(`/students/${id}`);

import api from "./client";

export const fetchStudents = () => api.get("/students").then((r) => r.data);
export const createStudent = (d) => api.post("/students", d).then((r) => r.data);
export const deleteStudent = (id) => api.delete(`/students/${id}`);
export const fetchAttendance = (date) => api.get("/attendance", { params: { date } }).then((r) => r.data);
export const markAttendance = (studentId, date, status) => api.post("/attendance", { studentId, date, status }).then((r) => r.data);
export const changeAttendance = (id, status) => api.put(`/attendance/${id}`, { status }).then((r) => r.data);
export const clearAttendance = (id) => api.delete(`/attendance/${id}`);

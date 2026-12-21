import api from "./client";

export const fetchCourses = () => api.get("/courses").then((r) => r.data);
export const createCourse = (d) => api.post("/courses", d).then((r) => r.data);
export const deleteCourse = (id) => api.delete(`/courses/${id}`);
export const fetchRegistrations = () => api.get("/registrations").then((r) => r.data);
export const registerStudent = (d) => api.post("/registrations", d).then((r) => r.data);
export const cancelRegistration = (id) => api.delete(`/registrations/${id}`);

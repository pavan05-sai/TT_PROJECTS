import api from "./client";

export const fetchQuestions = () => api.get("/quiz/questions").then((r) => r.data);
export const submitQuiz = (studentName, answers) => api.post("/quiz/submit", { studentName, answers }).then((r) => r.data);
export const fetchAttempts = () => api.get("/quiz/attempts").then((r) => r.data);

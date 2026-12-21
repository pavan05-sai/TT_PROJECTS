import api from "./client";

export const fetchProducts = () => api.get("/products").then((r) => r.data);
export const createProduct = (d) => api.post("/products", d).then((r) => r.data);
export const calculateBill = (customerName, items) => api.post("/bills/calculate", { customerName, items }).then((r) => r.data);
export const generateBill = (customerName, items) => api.post("/bills", { customerName, items }).then((r) => r.data);
export const fetchBills = () => api.get("/bills").then((r) => r.data);

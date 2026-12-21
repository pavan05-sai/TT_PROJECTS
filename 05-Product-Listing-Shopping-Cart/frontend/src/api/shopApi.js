import api from "./client";

export const fetchProducts = () => api.get("/products").then((r) => r.data);
export const createProduct = (d) => api.post("/products", d).then((r) => r.data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);
export const calculateCart = (items) => api.post("/cart/calculate", { items }).then((r) => r.data);
export const checkout = (items) => api.post("/cart/checkout", { items }).then((r) => r.data);

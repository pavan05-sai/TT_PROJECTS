import api from "./client";

export const fetchProducts = (search, lowStock) =>
  api.get("/products", { params: { ...(search ? { search } : {}), ...(lowStock ? { lowStock: true } : {}) } }).then((r) => r.data);
export const fetchSummary = () => api.get("/products/summary").then((r) => r.data);
export const createProduct = (d) => api.post("/products", d).then((r) => r.data);
export const updateProduct = (id, d) => api.put(`/products/${id}`, d).then((r) => r.data);
export const updateStock = (id, quantity) => api.patch(`/products/${id}/stock`, { quantity }).then((r) => r.data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

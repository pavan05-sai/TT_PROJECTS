import api from "./client";

export const fetchContacts = (name) => api.get("/contacts", { params: name ? { name } : {} }).then((r) => r.data);
export const createContact = (d) => api.post("/contacts", d).then((r) => r.data);
export const updateContact = (id, d) => api.put(`/contacts/${id}`, d).then((r) => r.data);
export const deleteContact = (id) => api.delete(`/contacts/${id}`);

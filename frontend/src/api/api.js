import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const fetchProducts = () => api.get("/api/products").then((r) => r.data);
export const bookOrder = (payload) => api.post("/api/orders", payload).then((r) => r.data);
export const getOrder = (id) => api.get(`/api/orders/${id}`).then((r) => r.data);
export const trackOrder = (id, phone) =>
  api.get(`/api/orders/${id}/track`, { params: { phone } }).then((r) => r.data);

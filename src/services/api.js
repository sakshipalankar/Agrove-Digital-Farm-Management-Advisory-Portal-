import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getFields = () => api.get("/fields");
export const getHarvests = () => api.get("/activities?type=harvest");
export const getAdvisory = () => api.get("/advisory");

export default api;
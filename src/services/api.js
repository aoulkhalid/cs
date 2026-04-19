import axios from "axios";

const API_URL = "https://csbackend-33-w3v2.vercel.app";

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

export const fetchMembers = () => api.get("/api/members").then((res) => res.data);
export const fetchFormations = () => api.get("/api/formations").then((res) => res.data);
export const fetchNews = () => api.get("/api/news").then((res) => res.data);

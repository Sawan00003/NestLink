// api.js
import axios from "axios";

// Create an axios instance to talk to backend
const api = axios.create({
  baseURL: "http://localhost:8000", // FastAPI backend URL
});

export default api;

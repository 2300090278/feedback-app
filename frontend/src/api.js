import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9095/api", // Spring Boot backend
});

export default api;

import axios from "axios";

// Dev mein VITE_API_URL khaali hota hai -> Vite proxy "/api" ko backend tak bhej deta hai.
// Prod (deploy) mein VITE_API_URL ko backend URL se set kar dete hain.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
});

export default api;

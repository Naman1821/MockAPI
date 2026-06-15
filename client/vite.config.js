import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Dev mein "/api/..." requests ko backend (5001) tak forward karo.
    // Isse CORS aur hardcoded URL ki tension nahi.
    proxy: {
      "/api": "http://localhost:5001",
    },
  },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite dev server runs on port 5173 by default and proxies /api calls
// to the Express server on port 5000, so the browser only ever talks to one origin.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});

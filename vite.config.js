import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    react(),
    tailwindcss(),
  ],
  server: {
    // API routes are Pages Functions: run `npm run dev:api` alongside `npm run dev`.
    proxy: {
      "/api": "http://127.0.0.1:8788",
    },
  },
});

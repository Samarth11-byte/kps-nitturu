import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages serves this project from a subpath.
  base: "/kps-nitturu/",
  plugins: [react(), tailwindcss()],
});

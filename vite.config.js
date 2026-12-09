import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The repo is published from docs/ on GitHub Pages at /salt-and-lemon/, so the
// base has to match the repo name for deep links to resolve.
export default defineConfig({
  base: "/salt-and-lemon/",
  plugins: [react()],
  build: {
    outDir: "docs",
    emptyOutDir: true,
  },
});

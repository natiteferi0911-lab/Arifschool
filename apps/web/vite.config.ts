import { defineConfig } from "vite-plus"

export default defineConfig({
  build: { target: "es2022", sourcemap: false },
  server: { port: 5173 },
  preview: { port: 4173 },
})

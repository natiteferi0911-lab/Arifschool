import { defineConfig } from "vite-plus"

export default defineConfig({
  test: { name: "server", include: ["test/**/*.test.ts"] },
})

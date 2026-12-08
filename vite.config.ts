import { defineConfig } from "vite-plus"

// Root Vite+ config: one place for lint, format and test settings across the monorepo.
export default defineConfig({
  defaultPackage: "./apps/web",
  lint: {
    ignorePatterns: ["**/dist/**", "prototype.html", "apps/web/src/legacy/**"],
    plugins: ["typescript", "unicorn", "oxc"],
    rules: {
      "no-console": ["error", { allow: ["warn", "error"] }],
      "typescript/no-explicit-any": "error",
      eqeqeq: "error",
    },
    overrides: [
      {
        files: ["apps/server/**"],
        env: { node: true },
        rules: { "no-console": "off" },
      },
      {
        files: ["**/*.test.ts", "e2e/**"],
        plugins: ["vitest"],
        rules: {
          "vitest/no-disabled-tests": "error",
          // @effect/vitest's it.effect / it.scoped are test blocks too.
          "vitest/no-standalone-expect": [
            "warn",
            { additionalTestBlockFunctions: ["it.effect", "it.scoped", "it.live"] },
          ],
        },
      },
    ],
  },
  fmt: {
    ignorePatterns: ["prototype.html", "apps/web/src/legacy/**", "apps/web/index.html", "apps/web/src/styles.css"],
    semi: false,
    printWidth: 120,
  },
  test: {
    projects: ["packages/*", "apps/server"],
  },
})

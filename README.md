# Arif School

E-learning marketplace for courses and digital products, in English, Amharic and Afaan Oromoo.

This repository moves the Arif School prototype to the production stack. Every screen and feature works the same as the
original single-file prototype, which stays in the
[Arifschool](https://github.com/natiteferi0911-lab/Arifschool) repository for reference.

## Stack

| Part                 | What                                                                                               |
| -------------------- | -------------------------------------------------------------------------------------------------- |
| Language and runtime | TypeScript 7, Node.js 24+                                                                          |
| Core library         | Effect 4.2                                                                                         |
| Shared model         | `packages/domain`: Identity, Catalog, Commerce, Community, Learning, Studio, plus the API contract |
| Frontend             | `apps/web`: Vite+ app (Effect UI for the screens, see below)                                       |
| Backend              | `apps/server`: Effect HTTP API on `@effect/platform-node`, in-memory storage                       |
| Tooling              | pnpm workspaces, Vite+ (`vp`) for build, lint, format and tests, Oxlint                            |
| Tests                | Vitest 5 with `@effect/vitest`, Playwright                                                         |

## Getting started

```bash
pnpm install
pnpm dev          # web app on http://localhost:5173
pnpm dev:server   # API on http://localhost:3000, docs at /docs
```

| Command          | Does                                              |
| ---------------- | ------------------------------------------------- |
| `pnpm build`     | Production build of the web app (`apps/web/dist`) |
| `pnpm check`     | Format, lint and type-aware checks (`vp check`)   |
| `pnpm typecheck` | TypeScript project build (`tsc -b`)               |
| `pnpm test`      | Domain and API tests (`vp test`)                  |
| `pnpm e2e`       | Playwright tests, desktop and mobile              |

## Layout

```
packages/domain   shared schemas, seed data and business rules (strict TypeScript)
  src/Catalog.ts    courses and products, discover order, product files
  src/Commerce.ts   platform fees, promo codes, discounts, affiliate payouts
  src/Identity.ts   roles, demo accounts, admin sections, ID verification
  src/Community.ts  schools, reviews and ratings
  src/Learning.ts   curriculum, progress, captions
  src/Studio.ts     video and file link checks for instructors
  src/Api.ts        HTTP API contract shared by server and web
apps/server       Effect HTTP server: catalog, commerce, identity, admin, health
apps/web          the web app
  src/shell.ts      the page layout the screens fill in
  src/legacy/app.ts the prototype's screens in TypeScript, reading data and rules from @arif/domain
e2e               Playwright tests
```

## Where the port stands

- Data and business rules live in `@arif/domain`, checked in strict mode and covered by tests. The web app and the
  server both use them, so prices, promo codes, fees and roles have one source.
- The screens in `apps/web/src/legacy` are the prototype's renderer moved to TypeScript as it was, so nothing a user
  sees changed. They are type-checked with looser settings (`src/legacy/tsconfig.json`) for now.
- Next: rebuild the screens one at a time as Effect UI components (`effect/ui/html`) and delete `legacy` when the last
  one moves; switch the web app from seed data to the API (`effect/rpc`); move storage to Cloudflare D1 and R2, and
  deploy on Workers with Durable Objects.

Demo accounts use the password `Arif1234`. They are fake and exist only in the prototype.

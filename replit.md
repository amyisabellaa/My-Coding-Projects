# Sentinel AI

AI-powered operational intelligence dashboard for monitoring incidents, assessing risk, and coordinating response actions.

## Run & Operate

- `pnpm --filter @workspace/sentinel-ai run dev` — run the frontend (Vite dev server)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite (imported from Next.js project, adapted to Vite)
- API: Express 5
- DB: PostgreSQL + Drizzle ORM (provisioned, not yet used by sentinel-ai)
- Build: Vite (frontend), esbuild (API server)

## Where things live

- `artifacts/sentinel-ai/src/App.tsx` — main dashboard page
- `artifacts/sentinel-ai/src/components/` — IncidentTable, StatCard
- `artifacts/sentinel-ai/src/lib/data.ts` — incident data, types, scenario definitions
- `artifacts/sentinel-ai/src/index.css` — all styles (dark theme, plain CSS)
- `artifacts/api-server/src/` — Express API server
- `lib/api-spec/openapi.yaml` — API contract source of truth

## Architecture decisions

- Imported project was Next.js 15 App Router; adapted to Vite since all components are purely client-side (no SSR, no server components, no Next.js APIs used). The `"use client"` directive was removed as it is a no-op in Vite.
- Plain CSS used throughout (no Tailwind/shadcn in the sentinel-ai UI) — the original project's styles are preserved exactly.
- Path alias `@/` maps to `artifacts/sentinel-ai/src/` (matches the Next.js `@/*` convention).

## Product

- Operational overview dashboard with live stat cards (health, incidents, priority, risk)
- Scenario engine to simulate disruptions (ransomware, phishing, flooding, server failure)
- Incident timeline feed and AI priority action recommendation
- Full incidents table with severity badges, status, team, and recommendations
- Responsive layout (sidebar collapses on mobile)

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Vite requires `PORT` and `BASE_PATH` env vars at startup; these are injected by the managed workflow.
- Do not run `pnpm dev` at workspace root — use `WorkflowsRestart` with the managed workflow name instead.

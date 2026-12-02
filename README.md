# Healthcare Dashboard

Patient management dashboard for a medical practice.

| Layer    | Stack                                                                  |
| -------- | ---------------------------------------------------------------------- |
| Frontend | React 19 + TypeScript, Vite, Mantine UI, React Router, TanStack Query |
| Backend  | FastAPI (Python), *coming next*                                        |
| Database | PostgreSQL, *coming next*                                              |

## Repository layout

```
healthcare-dashboard/
├── frontend/   # Vite + React + TypeScript SPA
└── backend/    # FastAPI service (TBD)
```

## Frontend

### Getting started

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev          # http://localhost:5173
```

In development, requests to `/api/*` are proxied to the FastAPI server at `http://localhost:8000` (see `vite.config.ts`).

### Scripts

| Script                 | What it does                         |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Start the Vite dev server            |
| `npm run build`        | Type-check and build for production  |
| `npm run preview`      | Serve the production build locally   |
| `npm run typecheck`    | Run the TypeScript compiler only     |
| `npm run lint`         | Lint with oxlint                     |
| `npm run format`       | Format with Prettier                 |
| `npm run format:check` | Check formatting (for CI)            |

### Technology choices

- **Vite**: fast dev server and build. The app is a client-side SPA talking to a separate FastAPI API, so a server framework like Next.js isn't needed.
- **Mantine**: a full component library (AppShell, tables, forms, notifications, modals) with a clean default look, so screens come together quickly.
- **Styling**: Mantine's theme (`src/app/theme.ts`) and style props for most things, plus **CSS Modules** (`*.module.css`) for custom styles. No runtime CSS-in-JS cost.
- **React Router**: data router (`createBrowserRouter`) with a shared layout route.
- **TanStack Query**: server-state caching, loading and error states, refetching. Query keys live next to each feature's API module.
- **oxlint + Prettier**: fast linting (React hooks rules included) and opinionated formatting.
- **TypeScript**: `strict` mode with `noUncheckedIndexedAccess` and an `@/` path alias for `src/`.

### Source structure

```
src/
├── app/            # App-wide setup: providers, router, theme, query client
├── layouts/        # Route layouts (AppShell with header and sidebar nav)
├── pages/          # Route-level components, kept thin
├── features/       # Feature modules (api, hooks, components, types)
│   └── patients/
└── lib/            # Shared utilities (typed fetch wrapper `apiClient`)
```

New domains (appointments, providers, auth) get their own folder under `features/` and route entries in `app/router.tsx`.

# Records Tracker web app

React, TypeScript, Redux Toolkit (RTK Query), built with Vite. Tests use Jest and React Testing Library.

## Run the app

Start the API and the web app in two terminals.

1. API: `cd src/RecordsTracker.Api && dotnet run` (listens on `http://localhost:5262`).
2. Web: `cd web && npm install && npm run dev` (opens on `http://localhost:5173`).

The Vite dev server forwards `/api` calls to the API. See `server.proxy` in `vite.config.ts`.

## Scripts

| Command | Action |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type check and build to `dist/` |
| `npm test` | Run the Jest tests |
| `npm run lint` | Run Oxlint |

## Structure

- `src/api/requestsApi.ts`: RTK Query endpoints for `/api/Requests`.
- `src/features/statusFilter/`: slice for the status filter (UI state).
- `src/app/`: store and typed hooks.
- `src/components/`: list, row, form, and filter.
- `src/types.ts`: API types. Status is a number: 0 Received, 1 InReview, 2 Completed.

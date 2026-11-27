# DealDesk — pairing exercise

A small deal-pipeline dashboard used for a live pairing session. It's intentionally
close to a real line-of-business front end:

- **React 19 + TypeScript**, built with **Vite**
- **TanStack Query (React Query) v5** for server state, **Axios** for HTTP
- **AG Grid** (Community) for the data grid
- **Mock Service Worker (MSW)** — the backend is mocked in the browser, so there is nothing else to run
- **Vitest + React Testing Library** for tests

## Before the session (please do this ahead of time — ~10 min)

1. Install **Node.js 20 or newer** (`node -v`).
2. Clone and install:

   ```bash
   git clone <repo-url> dealdesk-exercise
   cd dealdesk-exercise
   npm install
   ```

3. Make sure all three of these work:

   ```bash
   npm run dev      # opens http://localhost:5173 — you should see ~500 deals in a grid
   npm test         # all tests green
   npm run build    # type-check + production build
   ```

4. Have your usual editor ready, with your **AI coding assistant** of choice set up
   (Copilot, Cursor, Claude Code, …). Part of the session uses it; part of it doesn't.
5. Be ready to **share your screen** (editor + browser) and to think out loud.

You don't need to study the code in advance, but feel free to look around. The tasks
will be given to you during the session.

## Project map

```
src/
  api/          Axios client (interceptors) + REST calls
  hooks/        React Query hooks (queries & mutations)
  components/   Filters, KPI bar, AG Grid table, deal detail panel
  mocks/        MSW handlers + seeded in-memory data  ("the backend")
  test/         Test setup and helpers
```

## Mock API contract

| Method | Path              | Notes                                                              |
| ------ | ----------------- | ------------------------------------------------------------------ |
| GET    | `/api/deals`      | Query params: `sector`, `search`. Requires a bearer token.         |
| GET    | `/api/deals/:id`  | 404 if not found                                                   |
| PATCH  | `/api/deals/:id`  | Body: `{ stage?, notes? }`. Returns the updated deal. Can fail with `422` (business rule) or `5xx`. |

Errors come back as `{ message, code? }`; the Axios interceptor normalizes them to `ApiError`.

Treat `src/mocks/` as another team's service: read it to understand the contract, but
solve the tasks in the front-end code.

## Useful tools

- **React Query Devtools** — the flower icon in the bottom-right corner of the app.
- **React Developer Tools** browser extension (optional).

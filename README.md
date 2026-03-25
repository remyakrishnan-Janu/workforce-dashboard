# Workforce Management Dashboard

A React (TypeScript) single-page app for viewing workforce metrics, browsing employees, and managing tasks with search, filters, and client-side state.

## Tech stack

- **React 19** with **TypeScript**
- **Create React App** (`react-scripts` 5)
- **React Router** 7 (`BrowserRouter`, nested routes)
- **Context API** + **`useReducer`** for global state
- **CSS** (component-scoped stylesheets, responsive layout)

## Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** 9+

## Setup

```bash
cd workforce-dashboard
npm install
```

## Run locally

```bash
npm start
```

Opens [http://localhost:3000](http://localhost:3000) (or the next free port). The app redirects `/` to `/dashboard`.

## Build

```bash
npm run build
```

Outputs an optimized bundle under `build/`.

## Tests

```bash
npm test
```

Runs CRA’s Jest + React Testing Library runner in watch mode.

## Features

| Area | Behavior |
|------|----------|
| **Dashboard** (`/dashboard`) | Total employees; active / completed / pending task counts; bar chart by status; upcoming and recent tasks (open items by nearest due date, then completed by due date). |
| **Employees** (`/employees`) | List with name, role, status, task count; debounced name search; detail at `/employees/:id` with profile and assigned tasks. |
| **Tasks** (`/tasks`) | Full CRUD (add / edit / delete), inline status updates; debounced **title** search; combined filters (status, priority, assignee); detail at `/tasks/:id`. |
| **Routing** | `NavBar` with active section for nested routes (e.g. `/employees/3` highlights Employees). Unknown URLs → **404** page. |
| **Data** | Simulated API in `src/services/api.ts` (async delay, loading/error handling). |

## Bonus features (optional)

| Feature | What it does |
|---|---|
| **Role-based access (Admin vs Employee)** | Admin can manage all tasks and see full employee/task filters. Employee can only view their own profile + tasks; edit/delete are disabled and task status changes are limited to assigned tasks. |
| **Theme switcher (Light/Dark)** | Toggle in `NavBar` via Context; persisted in local storage. |
| **Notifications** | Toast-style notifications shown for task add/update/delete and UI events. |
| **Activity logs** | Dashboard shows “Recent actions” sourced from the global activity log. |
| **localStorage persistence** | Employees/tasks/role/theme are cached so refreshes don’t immediately reset the demo. |

## Documentation

- **[ARCHITECTURE_OVERVIEW.md](./ARCHITECTURE_OVERVIEW.md)** — folder layout, component hierarchy, separation of concerns.
- **[STATE_MANAGEMENT_APPROACH.md](./STATE_MANAGEMENT_APPROACH.md)** — why Context + `useReducer`, how data flows, local persistence.
- **[TECHNICAL_DECISIONS.md](./TECHNICAL_DECISIONS.md)** — libraries, API approach, optimizations, trade-offs, and bonus feature rationale.
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** — combined reference (kept for convenience).

## Project layout (summary)

```
src/
  components/     # Reusable UI (dashboard, employees, tasks, common)
  context/        # AppProvider + reducer
  hooks/          # useAppContext, useDebounce, useEmployees, useTasks
  pages/          # Route-level screens
  routes/         # Route table
  services/       # Data fetching (mock API)
  styles/         # Shared layout (e.g. message pages)
  types/          # Shared TypeScript types
```

## License

Private / educational use unless otherwise specified.

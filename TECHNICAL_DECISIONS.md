# Technical Decisions

## Libraries / frameworks

- **Create React App** (`react-scripts`) for a predictable baseline.
- **React Router** for the required pages and nested route patterns.
- **React Context + `useReducer`** for global state and demo-grade scalability.

## API integration

- Data fetching uses a **simulated async API** in `src/services/api.ts`.
- Pages handle:
  - loading states (`state.loading`),
  - error states (`state.error`),
  - and render the UI once data is available.

## Optimization strategies

- **Debounced search** via `src/hooks/useDebounce.ts`:
  - employees: debounced by name,
  - tasks: debounced by title.
- **`useMemo`** for derived statistics, chart config, and filtered task/employee lists.
- **`useCallback`** for stable event handlers on the Tasks page.
- **`React.memo`** for components that render frequently in lists and do not need to re-render on every parent update.

## Trade-offs considered

- Using one global context is simpler, but for very large apps it may increase re-render scope; splitting state into smaller contexts is an incremental next step.
- A mock API keeps the project runnable offline; swapping to real `fetch`/axios would require replacing only `src/services/api.ts` while preserving the UI contract types.

## Bonus features rationale

- **Role-based access (RBAC)**: role is stored in Context; Employee views are restricted in `Tasks`, `EmployeeDetails`, and task actions are disabled when not permitted.
- **Theme switcher**: theme is toggled from `NavBar` and applied by toggling `body.theme-dark`.
- **Notifications + activity logs**: task mutations update reducer state with a small, bounded notification list and activity log shown on the dashboard.
- **localStorage persistence**: keeps the demo state stable after reload without needing a backend.


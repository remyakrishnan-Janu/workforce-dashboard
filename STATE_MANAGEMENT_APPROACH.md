# State Management Approach

## Choice

The app uses **React Context + `useReducer`** (no Redux).

## Why this approach

- The data model is small/moderate: employees + tasks plus a few UI concerns (role/theme, notifications, activity log).
- A single reducer keeps mutations predictable and makes it easy to add new actions for task CRUD and UI events.
- It avoids extra boilerplate and dependencies while still demonstrating centralized state and side effects.

## Data flow

1. `AppProvider` reads an initial snapshot from `localStorage` cache (if available).
2. If the cache is missing, `AppProvider` runs `useEffect` to call `fetchEmployees()` and `fetchTasks()` from `src/services/api.ts`.
3. Successful fetch dispatches `SET_DATA`; failures dispatch `SET_ERROR`.
4. Pages consume state via:
   - `useEmployees()` / `useTasks()` hooks for domain-specific slices, and
   - `useAppContext()` for safe access when needed.
5. Mutations (add/update/delete task, role switch, theme toggle) dispatch reducer actions. Reducer updates `tasks` plus optional UI state:
   - Notifications
   - Activity logs

## Local persistence (optional)

After loading/mutations, the provider writes employees/tasks and UI preferences (role/theme/active employee) back to `localStorage` so the demo remains stable across refreshes.

## Performance considerations

- Derived values (stats, chart config, filtered lists) are computed in the pages using `useMemo`.
- Event handlers are memoized with `useCallback` where appropriate.
- Presentational list items use `React.memo` to reduce unnecessary re-renders.


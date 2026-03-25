# Architecture Overview

## Folder structure and organization

| Path | Responsibility |
|------|----------------|
| `src/components/dashboard/` | Dashboard-specific presentation (`DashboardCard`). |
| `src/components/employees/` | Employee list row (`EmployeeItem`), list container (`EmployeeList`). |
| `src/components/tasks/` | Task row (`TaskItem`), list (`TaskList`), modal form (`TaskForm`). |
| `src/components/common/` | Cross-feature UI: `NavBar`, `SearchBar`, `FilterPanel`. |
| `src/context/AppContext.tsx` | Global state (employees, tasks, UI preferences) + reducer actions. |
| `src/hooks/` | Reusable logic: `useAppContext`, `useDebounce`, `useEmployees`, `useTasks`. |
| `src/pages/` | Route screens (Dashboard, Employees, EmployeeDetails, Tasks, TaskDetails) + 404. |
| `src/routes/AppRoutes.tsx` | Route table + app layout wrapper (`NavBar` + page container). |
| `src/services/api.ts` | Simulated async API boundary. |
| `src/types/` | Shared domain types (`Employee`, `Task`). |
| `src/styles/` | Shared styles (e.g. message layout used by 404/access-denied views). |

## Separation of concerns

UI components are mostly presentational. Route pages compose hooks, derive view-specific state, and pass data/callbacks down to memoized children. The authoritative lists and UI preferences live in the Context + reducer. Any I/O lives behind `services/api.ts`.

## Component hierarchy (high level)

```
App
└── AppProvider
    └── BrowserRouter
        ├── NavBar
        └── Routes
            ├── Dashboard        → DashboardCard[], chart, activity log
            ├── Employees        → SearchBar, EmployeeList → EmployeeItem[]
            ├── EmployeeDetails  → profile + assigned task links (with RBAC guard)
            ├── Tasks            → SearchBar, FilterPanel, TaskList → TaskItem[], TaskForm (Admin only)
            ├── TaskDetails      → task meta + assignee (with RBAC guard)
            └── NotFound         → 404 page
```

## Reusability

Lists (`EmployeeList`, `TaskList`) and row components (`EmployeeItem`, `TaskItem`) are reusable and designed to receive role/permissions and action callbacks from the parent screen.


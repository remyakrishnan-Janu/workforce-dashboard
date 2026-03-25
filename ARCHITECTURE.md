# Workforce Management Dashboard - Architecture & Deliverables

## Rubric documentation (full details)

This project keeps the deep rubric-required documentation in dedicated files:

- `ARCHITECTURE_OVERVIEW.md` — folder structure, component hierarchy, separation of concerns.
- `STATE_MANAGEMENT_APPROACH.md` — Context + `useReducer`, data flow, and local persistence.
- `TECHNICAL_DECISIONS.md` — libraries, API approach, performance optimizations, trade-offs, and bonus feature rationale.

## Setup instructions

From the `workforce-dashboard` folder:

```bash
cd workforce-dashboard
npm install
```

## Dependencies

Key runtime dependencies (from `package.json`):

- `react`
- `react-dom`
- `react-router-dom`
- `react-scripts`
- `typescript`
- `web-vitals`

Testing/typing dependencies:

- `@testing-library/react`
- `@testing-library/user-event`
- `@testing-library/jest-dom`
- `@testing-library/dom`
- `@types/react`, `@types/react-dom`, `@types/node`, `@types/jest`

## How to run the app

```bash
npm start
```

By default the app redirects `/` to `/dashboard`.

## Feature list (what the app includes)

### Core features

- `Dashboard` (`/dashboard`)
  - Total employees
  - Active tasks, completed tasks, pending tasks
  - Summary cards
  - Simple bar chart (task status overview)
  - Recent actions / recent tasks list
- `Employees` (`/employees`)
  - Employee name, role, status, number of assigned tasks
  - Debounced search by employee name
  - Employee detail page at `/employees/:id` (profile + assigned tasks)
- `Tasks` (`/tasks`)
  - CRUD: add new task, edit task, delete task
  - Update task status via dropdown
  - Task form fields: title, description, assigned employee, status, priority, due date
  - Debounced search by task title
  - Filters combined with search: status, priority, assigned employee
  - Task detail page at `/tasks/:id`
- Routing and navigation
  - Navbar with active route highlighting (includes nested routes like `/employees/:id`)
  - Redirect from `/` to `/dashboard`
  - Dedicated 404 page for unknown routes

### Bonus features

- Role-based access (Admin vs Employee)
  - Role + active user selection in the navbar
  - Employee view restrictions (disabled edit/delete and limited access)
- Theme switcher (Light/Dark) using Context + class-based styling
- Notifications (toast-style) for task updates
- Activity logs (recent actions) on the dashboard
- localStorage persistence for demo state

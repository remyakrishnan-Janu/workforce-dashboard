import React, { createContext, useEffect, useReducer } from "react";
import { Employee, Task } from "../types";
import { fetchEmployees, fetchTasks } from "../services/api";

type Role = "Admin" | "Employee";
type Theme = "light" | "dark";

export type AppNotificationKind = "success" | "info" | "warning" | "error";

export interface AppNotification {
  id: string;
  message: string;
  kind: AppNotificationKind;
  createdAt: number;
}

export interface ActivityLogEntry {
  id: string;
  message: string;
  createdAt: number;
}

const CACHE_KEY = "wf-dashboard-cache-v1";

function safeReadCache(): {
  employees: Employee[];
  tasks: Task[];
  role: Role;
  activeEmployeeId: number | null;
  theme: Theme;
} | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<{
      employees: Employee[];
      tasks: Task[];
      role: Role;
      activeEmployeeId: number | null;
      theme: Theme;
    }>;

    if (!parsed.employees || !parsed.tasks) return null;

    return {
      employees: parsed.employees,
      tasks: parsed.tasks,
      role: parsed.role === "Employee" ? "Employee" : "Admin",
      activeEmployeeId:
        typeof parsed.activeEmployeeId === "number" ? parsed.activeEmployeeId : null,
      theme: parsed.theme === "dark" ? "dark" : "light",
    };
  } catch {
    return null;
  }
}

const cache = safeReadCache();
const hasCache = cache != null;

interface State {
  employees: Employee[];
  tasks: Task[];
  loading: boolean;
  error?: string;
  role: Role;
  activeEmployeeId: number | null;
  theme: Theme;
  notifications: AppNotification[];
  activityLog: ActivityLogEntry[];
}

const initialState: State = {
  employees: cache?.employees ?? [],
  tasks: cache?.tasks ?? [],
  loading: hasCache ? false : true,
  error: undefined,
  role: cache?.role ?? "Admin",
  activeEmployeeId: cache?.activeEmployeeId ?? 1,
  theme: cache?.theme ?? "light",
  notifications: [],
  activityLog: [],
};

type Action =
  | { type: "SET_DATA"; payload: { employees: Employee[]; tasks: Task[] } }
  | { type: "SET_ERROR"; payload: string }
  | { type: "ADD_TASK"; payload: Task }
  | { type: "UPDATE_TASK"; payload: Task }
  | { type: "DELETE_TASK"; payload: { id: number } }
  | { type: "SET_ROLE"; payload: { role: Role } }
  | { type: "SET_ACTIVE_EMPLOYEE"; payload: { employeeId: number | null } }
  | { type: "SET_THEME"; payload: { theme: Theme } }
  | { type: "TOGGLE_THEME" }
  | { type: "DISMISS_NOTIFICATION"; payload: { id: string } };

const reducer = (state: State, action: Action): State => {
  const now = Date.now();
  const makeId = () => `${now}-${Math.random().toString(16).slice(2)}`;

  switch (action.type) {
    case "SET_DATA":
      return {
        ...state,
        employees: action.payload.employees,
        tasks: action.payload.tasks,
        loading: false,
        error: undefined,
      };
    case "SET_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
        notifications: [
          {
            id: makeId(),
            kind: "success" as AppNotificationKind,
            message: `Task added: ${action.payload.title}`,
            createdAt: now,
          },
          ...state.notifications,
        ].slice(0, 3),
        activityLog: [
          {
            id: makeId(),
            message: `Task added: ${action.payload.title}`,
            createdAt: now,
          },
          ...state.activityLog,
        ].slice(0, 20),
      };
    case "UPDATE_TASK": {
      const previous = state.tasks.find((t) => t.id === action.payload.id);
      const statusChanged =
        previous && previous.status !== action.payload.status
          ? ` status updated: ${previous.status} -> ${action.payload.status}`
          : "";
      const assigneeChanged =
        previous && previous.employeeId !== action.payload.employeeId
          ? ` (assignee: ${previous.employeeId} -> ${action.payload.employeeId})`
          : "";

      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? { ...action.payload } : task
        ),
        notifications: [
          {
            id: makeId(),
            kind: (statusChanged ? "info" : "success") as AppNotificationKind,
            message: `Task updated: ${action.payload.title}${statusChanged}${assigneeChanged}`,
            createdAt: now,
          },
          ...state.notifications,
        ].slice(0, 3),
        activityLog: [
          {
            id: makeId(),
            message: `Task updated: ${action.payload.title}${statusChanged}`,
            createdAt: now,
          },
          ...state.activityLog,
        ].slice(0, 20),
      };
    }
    case "DELETE_TASK": {
      const deleted = state.tasks.find((t) => t.id === action.payload.id);
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.id),
        notifications: [
          {
            id: makeId(),
            kind: "warning" as AppNotificationKind,
            message: `Task deleted: ${deleted?.title ?? "Unknown task"}`,
            createdAt: now,
          },
          ...state.notifications,
        ].slice(0, 3),
        activityLog: [
          {
            id: makeId(),
            message: `Task deleted: ${deleted?.title ?? "Unknown task"}`,
            createdAt: now,
          },
          ...state.activityLog,
        ].slice(0, 20),
      };
    }
    case "SET_ROLE":
      return {
        ...state,
        role: action.payload.role,
        notifications: [
          {
            id: makeId(),
            kind: "info" as AppNotificationKind,
            message: `Role switched: ${action.payload.role}`,
            createdAt: now,
          },
          ...state.notifications,
        ].slice(0, 3),
        activityLog: [
          {
            id: makeId(),
            message: `Role switched: ${action.payload.role}`,
            createdAt: now,
          },
          ...state.activityLog,
        ].slice(0, 20),
      };
    case "SET_ACTIVE_EMPLOYEE":
      return {
        ...state,
        activeEmployeeId: action.payload.employeeId,
      };
    case "SET_THEME":
      return {
        ...state,
        theme: action.payload.theme,
        notifications: [
          {
            id: makeId(),
            kind: "info" as AppNotificationKind,
            message: `Theme set to ${action.payload.theme}`,
            createdAt: now,
          },
          ...state.notifications,
        ].slice(0, 3),
      };
    case "TOGGLE_THEME": {
      const nextTheme: Theme = state.theme === "light" ? "dark" : "light";
      return {
        ...state,
        theme: nextTheme,
        notifications: [
          {
            id: makeId(),
            kind: "info" as AppNotificationKind,
            message: `Theme switched: ${nextTheme}`,
            createdAt: now,
          },
          ...state.notifications,
        ].slice(0, 3),
      };
    }
    case "DISMISS_NOTIFICATION":
      return {
        ...state,
        notifications: state.notifications.filter((n) => n.id !== action.payload.id),
      };
    default:
      return state;
  }
};

interface AppContextType {
  state: State;
  dispatch: React.Dispatch<Action>;
}

export const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (hasCache) return;
    const loadData = async () => {
      try {
        const employees = await fetchEmployees();
        const tasks = await fetchTasks();
        dispatch({ type: "SET_DATA", payload: { employees, tasks } });
      } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        dispatch({ type: "SET_ERROR", payload: `Failed to load data: ${message}` });
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (state.loading) return;
    try {
      window.localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          employees: state.employees,
          tasks: state.tasks,
          role: state.role,
          activeEmployeeId: state.activeEmployeeId,
          theme: state.theme,
        })
      );
    } catch {
      // Non-fatal: localStorage may be blocked.
    }
  }, [state.employees, state.tasks, state.role, state.activeEmployeeId, state.theme, state.loading]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
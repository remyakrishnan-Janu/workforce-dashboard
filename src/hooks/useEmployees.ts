import { useAppContext } from "./useAppContext";

/**
 * Domain hook for employee views: employees, related tasks (e.g. counts), and load state.
 */
export const useEmployees = () => {
  const { state } = useAppContext();
  return {
    employees: state.employees,
    tasks: state.tasks,
    loading: state.loading,
    error: state.error,
    role: state.role,
    activeEmployeeId: state.activeEmployeeId,
    theme: state.theme,
    notifications: state.notifications,
    activityLog: state.activityLog,
  };
};

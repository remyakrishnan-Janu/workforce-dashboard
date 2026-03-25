import { useAppContext } from "./useAppContext";

/**
 * Domain hook for task views: tasks, assignees, mutations, and load state.
 */
export const useTasks = () => {
  const { state, dispatch } = useAppContext();
  return {
    tasks: state.tasks,
    employees: state.employees,
    role: state.role,
    activeEmployeeId: state.activeEmployeeId,
    theme: state.theme,
    notifications: state.notifications,
    activityLog: state.activityLog,
    dispatch,
    loading: state.loading,
    error: state.error,
  };
};

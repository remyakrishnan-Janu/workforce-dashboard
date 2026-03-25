import React, { useMemo } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { Task, Employee } from "../types";
import { useTasks } from "../hooks/useTasks";
import "./TaskDetails.css";

const TaskDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const { tasks, employees, loading, error, role, activeEmployeeId } =
    useTasks();

  const locationState = location.state as { from?: string; label?: string } | undefined;
  const backTo = locationState?.from || "/tasks";
  const backLabel =
    locationState?.label ||
    (locationState?.from?.startsWith("/employees/") ? "← Back to profile" : "← Back to tasks");

  const taskId = id ? parseInt(id, 10) : NaN;

  const task = useMemo(() => {
    if (Number.isNaN(taskId)) return undefined;
    return tasks.find((t: Task) => t.id === taskId);
  }, [tasks, taskId]);

  const employee = useMemo(() => {
    if (!task) return undefined;
    return employees.find((emp: Employee) => emp.id === task.employeeId);
  }, [employees, task]);

  if (loading) {
    return (
      <div className="task-details">
        <p>Loading task…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="task-details">
        <p className="error">{error}</p>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="message-page" role="alert">
        <h1>Task not found</h1>
        <p>This task does not exist or may have been removed.</p>
        <div className="message-actions">
          <Link to="/tasks">Back to tasks</Link>
          <Link to="/dashboard" className="secondary">
            Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const canView =
    role === "Admin" ||
    (role === "Employee" &&
      activeEmployeeId != null &&
      task.employeeId === activeEmployeeId);

  if (!canView) {
    return (
      <div className="message-page" role="alert">
        <h1>Access denied</h1>
        <p>You can only view details for tasks assigned to you.</p>
        <div className="message-actions">
          <Link to="/tasks">Back to tasks</Link>
          <Link to="/dashboard" className="secondary">
            Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="task-details">
      <Link to={backTo} className="back-link">
        {backLabel}
      </Link>
      <h1>{task.title}</h1>
      <p>{task.description}</p>
      <div className="task-meta">
        <p>
          <strong>Status:</strong> {task.status}
        </p>
        <p>
          <strong>Priority:</strong> {task.priority}
        </p>
        <p>
          <strong>Due date:</strong> {task.dueDate}
        </p>
        <p>
          <strong>Assigned employee:</strong> {employee ? employee.name : "Unassigned"}
        </p>
      </div>
    </div>
  );
};

export default TaskDetails;

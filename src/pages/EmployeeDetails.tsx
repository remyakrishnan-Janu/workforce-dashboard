import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { Employee, Task } from "../types";
import { useEmployees } from "../hooks/useEmployees";
import "./EmployeeDetails.css";

const EmployeeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { employees, tasks, loading, error, role, activeEmployeeId } =
    useEmployees();

  const employeeId = id ? parseInt(id, 10) : NaN;

  const employee = useMemo(() => {
    if (Number.isNaN(employeeId)) return undefined;
    return employees.find((emp: Employee) => emp.id === employeeId);
  }, [employees, employeeId]);

  const assignedTasks = useMemo(() => {
    if (Number.isNaN(employeeId)) return [];
    return tasks.filter((task: Task) => task.employeeId === employeeId);
  }, [tasks, employeeId]);

  const DEFAULT_PROFILE_IMG = "https://cdn-icons-png.flaticon.com/512/847/847969.png";

  if (loading) {
    return (
      <div className="employee-details">
        <p>Loading profile…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="employee-details">
        <p className="error">{error}</p>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="message-page" role="alert">
        <h1>Employee not found</h1>
        <p>This employee does not exist or the link may be incorrect.</p>
        <div className="message-actions">
          <Link to="/employees">Back to employees</Link>
          <Link to="/dashboard" className="secondary">
            Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const canView =
    role === "Admin" || (role === "Employee" && employee.id === activeEmployeeId);

  if (!canView) {
    return (
      <div className="message-page" role="alert">
        <h1>Access denied</h1>
        <p>You can only view your own employee profile.</p>
        <div className="message-actions">
          <Link to="/employees">Back to employees</Link>
          <Link to="/dashboard" className="secondary">
            Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="employee-details">
      <Link to="/employees" className="back-link">
        ← Back to employees
      </Link>
      <h1>{employee.name}</h1>
      <div className="employee-profile">
        <div className="profile-avatar">
          <img
            src={employee.profilePic || DEFAULT_PROFILE_IMG}
            alt={`${employee.name} profile`}
          />
        </div>
        <div className="profile-info">
          <h2>Profile information</h2>
          <p>
            <strong>Role:</strong> {employee.role}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <span className={`status ${employee.status.toLowerCase()}`}>{employee.status}</span>
          </p>
          <p>
            <strong>Email:</strong> {employee.email || "N/A"}
          </p>
          <p>
            <strong>Phone:</strong> {employee.phone || "N/A"}
          </p>
          <p>
            <strong>Department:</strong> {employee.department || "N/A"}
          </p>
          <p>
            <strong>Location:</strong> {employee.location || "N/A"}
          </p>
          <p>
            <strong>Assigned tasks:</strong> {assignedTasks.length}
          </p>
        </div>
      </div>

      <div className="assigned-tasks">
        <h2>Assigned tasks</h2>
        {assignedTasks.length === 0 ? (
          <p>No tasks assigned.</p>
        ) : (
          <ul>
            {assignedTasks.map((task: Task) => (
              <li key={task.id}>
                <Link
                  to={`/tasks/${task.id}`}
                  state={{ from: `/employees/${employee.id}`, label: "← Back to profile" }}
                >
                  <strong>{task.title}</strong> — {task.status} (priority: {task.priority})
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default EmployeeDetails;

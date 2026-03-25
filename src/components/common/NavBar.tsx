import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './NavBar.css';
import { useAppContext } from '../../hooks/useAppContext';

const NavBar: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;
  const { state, dispatch } = useAppContext();
  const { role, activeEmployeeId, theme, employees } = state;

  useEffect(() => {
    if (role !== "Employee") return;
    if (activeEmployeeId != null) return;
    if (employees.length === 0) return;
    dispatch({
      type: "SET_ACTIVE_EMPLOYEE",
      payload: { employeeId: employees[0].id },
    });
  }, [role, activeEmployeeId, employees, dispatch]);

  const sectionActive = (base: string, exact?: boolean) => {
    if (exact) return path === base;
    return path === base || path.startsWith(`${base}/`);
  };

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-brand">
        <Link to="/dashboard">Workforce Management</Link>
      </div>

      <div className="navbar-right">
        <ul className="navbar-nav">
          <li className={sectionActive('/dashboard', true) ? 'active' : ''}>
            <Link to="/dashboard">Dashboard</Link>
          </li>
          <li className={sectionActive('/employees') ? 'active' : ''}>
            <Link to="/employees">Employees</Link>
          </li>
          <li className={sectionActive('/tasks') ? 'active' : ''}>
            <Link to="/tasks">Tasks</Link>
          </li>
        </ul>

        <div className="navbar-tools" aria-label="User and theme controls">
          <label className="navbar-tool">
            <span className="navbar-tool-label">Role</span>
            <select
              value={role}
              onChange={(e) =>
                dispatch({
                  type: "SET_ROLE",
                  payload: { role: e.target.value as "Admin" | "Employee" },
                })
              }
            >
              <option value="Admin">Admin</option>
              <option value="Employee">Employee</option>
            </select>
          </label>

          {role === "Employee" && (
            <label className="navbar-tool">
              <span className="navbar-tool-label">User</span>
              <select
                value={activeEmployeeId ?? ""}
                onChange={(e) =>
                  dispatch({
                    type: "SET_ACTIVE_EMPLOYEE",
                    payload: { employeeId: parseInt(e.target.value, 10) },
                  })
                }
              >
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
              </select>
            </label>
          )}

          <button
            type="button"
            className="theme-toggle"
            onClick={() => dispatch({ type: "TOGGLE_THEME" })}
            aria-label="Toggle light/dark theme"
          >
            {theme === "light" ? "Dark" : "Light"} mode
          </button>
        </div>
      </div>
    </nav>
  );
};

export default React.memo(NavBar);
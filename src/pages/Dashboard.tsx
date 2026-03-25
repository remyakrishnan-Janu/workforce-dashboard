import React, { useMemo } from "react";
import { Task } from "../types";
import { useEmployees } from "../hooks/useEmployees";
import DashboardCard from "../components/dashboard/DashboardCard";
import ActivityLogPanel from "../components/common/ActivityLogPanel";
import "./Dashboard.css";

/** Open tasks first (soonest due), then completed (most recently due). */
function selectRecentTasks(tasks: Task[], limit: number): Task[] {
  const open = tasks.filter((t) => t.status !== "Completed");
  const done = tasks.filter((t) => t.status === "Completed");
  const byDueAsc = (a: Task, b: Task) =>
    new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  const byDueDesc = (a: Task, b: Task) =>
    new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime();
  const sortedOpen = [...open].sort(byDueAsc);
  const sortedDone = [...done].sort(byDueDesc);
  return [...sortedOpen, ...sortedDone].slice(0, limit);
}

const Dashboard = () => {
  const { employees, tasks, loading, error, activityLog } = useEmployees();

  const stats = useMemo(() => {
    const completedTasks = tasks.filter((t: Task) => t.status === "Completed").length;
    const pendingTasks = tasks.filter((t: Task) => t.status === "Pending").length;
    const inProgressTasks = tasks.filter((t: Task) => t.status === "In Progress").length;
    return {
      totalEmployees: employees.length,
      completedTasks,
      pendingTasks,
      inProgressTasks,
      activeTasks: pendingTasks + inProgressTasks,
    };
  }, [employees, tasks]);

  const chartData = useMemo(
    () => [
      { label: "Pending", value: stats.pendingTasks, color: "#ffc107" },
      { label: "In Progress", value: stats.inProgressTasks, color: "#007bff" },
      { label: "Completed", value: stats.completedTasks, color: "#28a745" },
    ],
    [stats.pendingTasks, stats.inProgressTasks, stats.completedTasks]
  );

  const maxValue = useMemo(() => Math.max(...chartData.map((d) => d.value), 0), [chartData]);

  const recentActivities = useMemo(() => selectRecentTasks(tasks, 5), [tasks]);

  if (loading) {
    return (
      <div className="dashboard">
        <p>Loading dashboard…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <DashboardCard title="Total Employees" value={stats.totalEmployees} icon="👥" />
        <DashboardCard title="Active Tasks" value={stats.activeTasks} icon="📋" />
        <DashboardCard title="Completed Tasks" value={stats.completedTasks} icon="✅" />
        <DashboardCard title="Pending Tasks" value={stats.pendingTasks} icon="⏳" />
      </div>

      <div className="chart-section">
        <h2>Task status overview</h2>
        <div className="bar-chart" role="img" aria-label="Bar chart of tasks by status">
          {chartData.map((item) => (
            <div key={item.label} className="chart-item">
              <div className="bar-container">
                <div
                  className="bar"
                  style={{
                    height: maxValue > 0 ? `${(item.value / maxValue) * 100}%` : "0%",
                    backgroundColor: item.color,
                  }}
                />
              </div>
              <span className="bar-label">{item.label}</span>
              <span className="bar-value">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="recent-activities">
        <h2>Upcoming and recent tasks</h2>
        <p className="recent-activities-hint">
          Open work ordered by nearest due date, then recently completed.
        </p>
        <ul>
          {recentActivities.map((task: Task) => (
            <li key={task.id}>
              <strong>{task.title}</strong> — {task.status} (due {task.dueDate})
            </li>
          ))}
        </ul>
      </div>

      <ActivityLogPanel entries={activityLog} title="Recent actions" />
    </div>
  );
};

export default Dashboard;

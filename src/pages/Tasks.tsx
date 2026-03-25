import React, { useState, useMemo, useCallback } from "react";
import { Task } from "../types";
import { useTasks } from "../hooks/useTasks";
import TaskList from "../components/tasks/TaskList";
import TaskForm from "../components/tasks/TaskForm";
import SearchBar from "../components/common/SearchBar";
import FilterPanel from "../components/common/FilterPanel";
import { useDebounce } from "../hooks/useDebounce";
import "./Tasks.css";

const Tasks: React.FC = () => {
  const { tasks, employees, dispatch, loading, error, role, activeEmployeeId } =
    useTasks();
  const isAdmin = role === "Admin";

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    employee: "",
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const debouncedSearch = useDebounce(searchTerm, 300);

  const getEmployeeById = useCallback(
    (id: number) => employees.find((emp) => emp.id === id),
    [employees]
  );

  const filteredTasks = useMemo(() => {
    const search = debouncedSearch.trim().toLowerCase();

    const baseTasks =
      role === "Employee"
        ? activeEmployeeId != null
          ? tasks.filter((task) => task.employeeId === activeEmployeeId)
          : []
        : tasks;

    return baseTasks.filter((task) => {
      const matchesSearch = !search || task.title.toLowerCase().includes(search);

      const matchesStatus = !filters.status || task.status === filters.status;

      const matchesPriority = !filters.priority || task.priority === filters.priority;

      const matchesEmployee =
        isAdmin
          ? !filters.employee ||
            task.employeeId.toString() === filters.employee
          : true;

      return matchesSearch && matchesStatus && matchesPriority && matchesEmployee;
    });
  }, [tasks, role, activeEmployeeId, debouncedSearch, filters, isAdmin]);

  const handleStatusFilterChange = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, status: value }));
  }, []);

  const handlePriorityFilterChange = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, priority: value }));
  }, []);

  const handleEmployeeFilterChange = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, employee: value }));
  }, []);

  const handleAddTask = useCallback(() => {
    setSelectedTask(null);
    setIsFormOpen(true);
  }, []);

  const handleEditTask = useCallback((task: Task) => {
    setSelectedTask(task);
    setIsFormOpen(true);
  }, []);

  const handleDeleteTask = useCallback(
    (taskId: number) => {
      dispatch({ type: "DELETE_TASK", payload: { id: taskId } });
    },
    [dispatch]
  );

  const handleStatusChange = useCallback(
    (taskId: number, status: Task["status"]) => {
      const task = tasks.find((t) => t.id === taskId);
      if (!task) return;

      // Employee view is limited to their assigned tasks.
      if (
        role === "Employee" &&
        activeEmployeeId != null &&
        task.employeeId !== activeEmployeeId
      ) {
        return;
      }

      dispatch({
        type: "UPDATE_TASK",
        payload: { ...task, status },
      });
    },
    [dispatch, tasks, role, activeEmployeeId]
  );

  const handleSubmit = useCallback(
    (taskData: Omit<Task, "id">) => {
      if (selectedTask) {
        dispatch({
          type: "UPDATE_TASK",
          payload: { ...taskData, id: selectedTask.id },
        });
      } else {
        dispatch({
          type: "ADD_TASK",
          payload: { ...taskData, id: Date.now() },
        });
      }

      setIsFormOpen(false);
    },
    [dispatch, selectedTask]
  );

  const handleCancel = useCallback(() => {
    setIsFormOpen(false);
  }, []);

  if (loading) {
    return (
      <div className="tasks">
        <p>Loading tasks…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="tasks">
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <div className="tasks">
      <h1>Task management</h1>

      <div className="tasks-controls">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search tasks by title…"
        />

        <FilterPanel
          statusFilter={filters.status}
          priorityFilter={filters.priority}
          employeeFilter={
            role === "Employee" && activeEmployeeId != null
              ? activeEmployeeId.toString()
              : filters.employee
          }
          employees={employees}
          hideEmployeeFilter={!isAdmin}
          onStatusChange={handleStatusFilterChange}
          onPriorityChange={handlePriorityFilterChange}
          onEmployeeChange={handleEmployeeFilterChange}
        />

        {isAdmin && (
          <button type="button" className="add-task-btn" onClick={handleAddTask}>
            + Add task
          </button>
        )}
      </div>

      <div className="task-list">
        <TaskList
          tasks={filteredTasks}
          getEmployeeById={getEmployeeById}
          onStatusChange={handleStatusChange}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
          role={role}
          activeEmployeeId={activeEmployeeId}
        />
      </div>

      {isFormOpen && isAdmin && (
        <TaskForm
          task={selectedTask || undefined}
          employees={employees}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
};

export default Tasks;

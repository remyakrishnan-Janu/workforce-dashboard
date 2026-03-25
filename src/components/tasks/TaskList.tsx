import React from "react";
import { Task, Employee } from "../../types";
import TaskItem from "./TaskItem";

export interface TaskListProps {
  tasks: Task[];
  getEmployeeById: (id: number) => Employee | undefined;
  onStatusChange: (taskId: number, status: Task["status"]) => void;
  onDelete?: (taskId: number) => void;
  onEdit?: (task: Task) => void;
  role: "Admin" | "Employee";
  activeEmployeeId: number | null;
  emptyMessage?: string;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  getEmployeeById,
  onStatusChange,
  onDelete,
  onEdit,
  role,
  activeEmployeeId,
  emptyMessage = "No tasks found.",
}) => {
  if (tasks.length === 0) {
    return <p className="no-data">{emptyMessage}</p>;
  }

  const canEdit = role === "Admin";

  return (
    <>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          employee={getEmployeeById(task.employeeId)}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
          onEdit={onEdit}
          canEdit={canEdit}
          canChangeStatus={role === "Admin" || task.employeeId === activeEmployeeId}
        />
      ))}
    </>
  );
};

export default React.memo(TaskList);

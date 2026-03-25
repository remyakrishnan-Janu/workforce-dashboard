import React from 'react';
import { Task, Employee } from '../../types';
import './TaskItem.css';

interface TaskItemProps {
  task: Task;
  employee?: Employee; // ✅ added
  onDelete?: (id: number) => void;
  onStatusChange: (id: number, status: Task['status']) => void;
  onEdit?: (task: Task) => void; // ✅ added
  canEdit: boolean;
  canChangeStatus: boolean;
}

const TaskItem: React.FC<TaskItemProps> = ({
  task,
  employee,
  onDelete,
  onStatusChange,
  onEdit,
  canEdit,
  canChangeStatus,
}) => {
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onStatusChange(task.id, e.target.value as Task['status']);
  };

  return (
    <div className="task-item">
      {/* 🔹 Title */}
      <h3>{task.title}</h3>

      {/* 🔹 Description */}
      <p>{task.description}</p>

      {/* 🔹 Assigned Employee */}
      <p className="assigned">
        Assigned to: <strong>{employee?.name || "Unassigned"}</strong>
      </p>

      {/* 🔹 Details */}
      <div className="task-details">
        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>

        <span className={`status ${task.status.toLowerCase()}`}>
          {task.status}
        </span>

        <span className="due-date">
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </span>
      </div>

      {/* 🔹 Actions */}
      <div className="task-actions">
        {/* Status Change */}
        <select
          value={task.status}
          onChange={handleStatusChange}
          disabled={!canChangeStatus}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        {/* Edit */}
        {canEdit && onEdit && (
          <button onClick={() => onEdit(task)} className="edit-btn">
            Edit
          </button>
        )}

        {/* Delete */}
        {canEdit && onDelete && (
          <button onClick={() => onDelete(task.id)} className="delete-btn">
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default React.memo(TaskItem);
import React from 'react';
import { Employee } from '../../types';
import './FilterPanel.css';

interface FilterPanelProps {
  statusFilter: string;
  priorityFilter: string;
  employeeFilter: string;
  employees: Employee[];
  hideEmployeeFilter?: boolean;
  onStatusChange: (status: string) => void;
  onPriorityChange: (priority: string) => void;
  onEmployeeChange: (employeeId: string) => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  statusFilter,
  priorityFilter,
  employeeFilter,
  employees,
  hideEmployeeFilter,
  onStatusChange,
  onPriorityChange,
  onEmployeeChange,
}) => {
  return (
    <div className="filter-panel">
      <h3>Filters</h3>
      <div className="filter-group">
        <label>Status:</label>
        <select value={statusFilter} onChange={(e) => onStatusChange(e.target.value)}>
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
      <div className="filter-group">
        <label>Priority:</label>
        <select value={priorityFilter} onChange={(e) => onPriorityChange(e.target.value)}>
          <option value="">All</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>
      <div className="filter-group">
        <label>Employee:</label>
        {!hideEmployeeFilter && (
          <select value={employeeFilter} onChange={(e) => onEmployeeChange(e.target.value)}>
            <option value="">All</option>
            {employees.map((employee) => (
              <option key={employee.id} value={employee.id.toString()}>
                {employee.name}
              </option>
            ))}
          </select>
        )}
        {hideEmployeeFilter && <span className="filter-disabled">Assigned to you</span>}
      </div>
    </div>
  );
};

export default React.memo(FilterPanel);
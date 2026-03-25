import React from 'react';
import { Link } from 'react-router-dom';
import { Employee } from '../../types';
import './EmployeeItem.css';

interface EmployeeItemProps {
  employee: Employee;
  taskCount: number;
}

const DEFAULT_PROFILE_IMG =
  'https://cdn-icons-png.flaticon.com/512/847/847969.png';

const EmployeeItem: React.FC<EmployeeItemProps> = ({ employee, taskCount }) => {
  return (
    <Link to={`/employees/${employee.id}`} className="employee-item">
      {/* Avatar */}
      <div className="employee-avatar">
        <img
          src={employee.profilePic || DEFAULT_PROFILE_IMG}
          alt={`${employee.name} profile`}
        />
      </div>

      {/* Info */}
      <div className="employee-info">
        <h3>{employee.name}</h3>
        <p>{employee.role}</p>

        <span className={`status ${employee.status.toLowerCase()}`}>
          {employee.status}
        </span>
      </div>

      {/* Stats */}
      <div className="employee-stats">
        <p>Tasks: {taskCount}</p>
        <span className="view-details">View Details →</span>
      </div>
    </Link>
  );
};

export default React.memo(EmployeeItem);
import React from "react";
import { EmployeeWithTaskCount } from "../../types";
import EmployeeItem from "./EmployeeItem";

export interface EmployeeListProps {
  employees: EmployeeWithTaskCount[];
  emptyMessage?: string;
}

const EmployeeList: React.FC<EmployeeListProps> = ({
  employees,
  emptyMessage = "No employees match your search.",
}) => {
  if (employees.length === 0) {
    return <p className="no-results">{emptyMessage}</p>;
  }

  return (
    <div className="employee-list">
      {employees.map((employee) => (
        <EmployeeItem
          key={employee.id}
          employee={employee}
          taskCount={employee.taskCount}
        />
      ))}
    </div>
  );
};

export default React.memo(EmployeeList);

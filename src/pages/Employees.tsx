import React, { useMemo, useState } from "react";
import { Employee } from "../types";
import { useEmployees } from "../hooks/useEmployees";
import { useDebounce } from "../hooks/useDebounce";
import EmployeeList from "../components/employees/EmployeeList";
import SearchBar from "../components/common/SearchBar";
import "./Employees.css";

const Employees = () => {
  const { employees, tasks, loading, error, role, activeEmployeeId } =
    useEmployees();
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);

  const employeesWithTaskCount = useMemo(() => {
    return employees.map((employee: Employee) => ({
      ...employee,
      taskCount: tasks.filter((task) => task.employeeId === employee.id).length,
    }));
  }, [employees, tasks]);

  const filteredEmployees = useMemo(() => {
    if (role === "Employee" && activeEmployeeId != null) {
      return employeesWithTaskCount.filter((e) => e.id === activeEmployeeId);
    }

    const normalizedSearch = debouncedSearch.trim().toLowerCase();
    if (!normalizedSearch) return employeesWithTaskCount;
    return employeesWithTaskCount.filter((employee) =>
      employee.name.toLowerCase().includes(normalizedSearch)
    );
  }, [employeesWithTaskCount, debouncedSearch, role, activeEmployeeId]);

  if (loading) {
    return (
      <div className="employees">
        <p>Loading employees…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="employees">
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <div className="employees">
      <h1>{role === "Employee" ? "My Profile" : "Employees"}</h1>
      {role !== "Employee" && (
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search employees by name…"
        />
      )}
      <EmployeeList
        employees={filteredEmployees}
        emptyMessage={
          role === "Employee"
            ? "No employee profile found for the active user."
            : debouncedSearch.trim()
              ? "No employees match your search."
              : "No employees found."
        }
      />
    </div>
  );
};

export default Employees;

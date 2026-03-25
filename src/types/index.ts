export interface Employee {
  id: number;
  name: string;
  role: string;
  status: 'Active' | 'Inactive';
  profilePic?: string;
  email?: string;
  phone?: string;
  department?: string;
  location?: string;
}

export type EmployeeWithTaskCount = Employee & { taskCount: number };

export interface Task {
  id: number;
  title: string;
  description: string;
  employeeId: number;
  status: 'Pending' | 'In Progress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
}
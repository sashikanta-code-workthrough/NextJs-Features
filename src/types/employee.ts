export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  salary: number;
  joinDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEmployeeDTO {
  name: string;
  email: string;
  department: string;
  position: string;
  salary: number;
  joinDate: string;
}

export type UpdateEmployeeDTO = Partial<CreateEmployeeDTO>;

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

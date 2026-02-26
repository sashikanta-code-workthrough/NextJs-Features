import { apiClient } from './api.client';
import {
  Employee,
  CreateEmployeeDTO,
  UpdateEmployeeDTO,
  ApiResponse,
} from '@/types/employee';

const EMPLOYEES_ENDPOINT = '/api/employees';

export const employeeService = {
  async getAll(): Promise<ApiResponse<Employee[]>> {
    return apiClient.get<ApiResponse<Employee[]>>(EMPLOYEES_ENDPOINT);
  },

  async getById(id: string): Promise<ApiResponse<Employee>> {
    return apiClient.get<ApiResponse<Employee>>(`${EMPLOYEES_ENDPOINT}/${id}`);
  },

  async create(employee: CreateEmployeeDTO): Promise<ApiResponse<Employee>> {
    return apiClient.post<ApiResponse<Employee>>(EMPLOYEES_ENDPOINT, employee);
  },

  async update(
    id: string,
    employee: UpdateEmployeeDTO
  ): Promise<ApiResponse<Employee>> {
    return apiClient.put<ApiResponse<Employee>>(
      `${EMPLOYEES_ENDPOINT}/${id}`,
      employee
    );
  },

  async delete(id: string): Promise<ApiResponse<void>> {
    return apiClient.delete<ApiResponse<void>>(`${EMPLOYEES_ENDPOINT}/${id}`);
  },
};

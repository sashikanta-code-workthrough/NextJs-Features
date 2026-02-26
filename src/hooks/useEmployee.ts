'use client';

import { useState, useCallback } from 'react';
import { Employee, CreateEmployeeDTO, UpdateEmployeeDTO } from '@/types/employee';
import { employeeService } from '@/services/employee.service';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/lib/constants';

interface UseEmployeeReturn {
  employees: Employee[];
  loading: boolean;
  error: string | null;
  success: string | null;
  fetchEmployees: () => Promise<void>;
  createEmployee: (employee: CreateEmployeeDTO) => Promise<void>;
  updateEmployee: (id: string, employee: UpdateEmployeeDTO) => Promise<void>;
  deleteEmployee: (id: string) => Promise<void>;
  clearMessages: () => void;
}

export const useEmployee = (): UseEmployeeReturn => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const clearMessages = useCallback(() => {
    setError(null);
    setSuccess(null);
  }, []);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    clearMessages();
    try {
      const response = await employeeService.getAll();
      if (response.success && response.data) {
        setEmployees(response.data);
      } else {
        setError(response.error || ERROR_MESSAGES.FETCH_ERROR);
      }
    } catch (err) {
      setError(ERROR_MESSAGES.FETCH_ERROR);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [clearMessages]);

  const createEmployee = useCallback(
    async (employee: CreateEmployeeDTO) => {
      setLoading(true);
      clearMessages();
      try {
        const response = await employeeService.create(employee);
        if (response.success && response.data) {
          setEmployees((prev) => [...prev, response.data as Employee]);
          setSuccess(SUCCESS_MESSAGES.CREATED);
        } else {
          setError(response.error || ERROR_MESSAGES.CREATE_ERROR);
        }
      } catch (err) {
        setError(ERROR_MESSAGES.CREATE_ERROR);
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [clearMessages]
  );

  const updateEmployee = useCallback(
    async (id: string, employee: UpdateEmployeeDTO) => {
      setLoading(true);
      clearMessages();
      try {
        const response = await employeeService.update(id, employee);
        if (response.success && response.data) {
          setEmployees((prev) =>
            prev.map((emp) => (emp.id === id ? (response.data as Employee) : emp))
          );
          setSuccess(SUCCESS_MESSAGES.UPDATED);
        } else {
          setError(response.error || ERROR_MESSAGES.UPDATE_ERROR);
        }
      } catch (err) {
        setError(ERROR_MESSAGES.UPDATE_ERROR);
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [clearMessages]
  );

  const deleteEmployee = useCallback(
    async (id: string) => {
      setLoading(true);
      clearMessages();
      try {
        const response = await employeeService.delete(id);
        if (response.success) {
          setEmployees((prev) => prev.filter((emp) => emp.id !== id));
          setSuccess(SUCCESS_MESSAGES.DELETED);
        } else {
          setError(response.error || ERROR_MESSAGES.DELETE_ERROR);
        }
      } catch (err) {
        setError(ERROR_MESSAGES.DELETE_ERROR);
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [clearMessages]
  );

  return {
    employees,
    loading,
    error,
    success,
    fetchEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    clearMessages,
  };
};

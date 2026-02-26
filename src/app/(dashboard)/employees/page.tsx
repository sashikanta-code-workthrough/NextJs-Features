'use client';

import { useEffect, useState } from 'react';
import { Employee, CreateEmployeeDTO } from '@/types/employee';
import { useEmployee } from '@/hooks/useEmployee';
import { EmployeeForm } from '@/components/forms/EmployeeForm';
import { EmployeeList } from '@/components/layout/EmployeeList';
import { Card } from '@/components/ui/Card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import {
  ErrorMessage,
  SuccessMessage,
} from '@/components/common/MessageAlert';
import styles from './page.module.css';

export default function EmployeesPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | undefined>();
  const {
    employees,
    loading,
    error,
    success,
    fetchEmployees,
    createEmployee,
    deleteEmployee,
    clearMessages,
  } = useEmployee();

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleFormSubmit = async (employee: CreateEmployeeDTO) => {
    await createEmployee(employee);
    setShowForm(false);
    setEditingEmployee(undefined);
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      await deleteEmployee(id);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Employee Management</h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingEmployee(undefined);
          }}
          className={styles.toggleButton}
        >
          {showForm ? 'Hide Form' : 'Add Employee'}
        </button>
      </div>

      {error && (
        <ErrorMessage message={error} onClose={clearMessages} />
      )}
      {success && (
        <SuccessMessage message={success} onClose={clearMessages} />
      )}

      {showForm && (
        <Card title={editingEmployee ? 'Edit Employee' : 'Add New Employee'}>
          <EmployeeForm
            onSubmit={handleFormSubmit}
            loading={loading}
            initialData={editingEmployee}
          />
        </Card>
      )}

      <Card title={`Employees (${employees.length})`}>
        {loading && employees.length === 0 ? (
          <LoadingSpinner />
        ) : (
          <EmployeeList
            employees={employees}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </Card>
    </div>
  );
}

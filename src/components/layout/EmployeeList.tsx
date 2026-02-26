'use client';

import { Employee } from '@/types/employee';
import { formatDate, formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import styles from '@/styles/components.module.css';

interface EmployeeListProps {
  employees: Employee[];
  loading?: boolean;
  onEdit?: (employee: Employee) => void;
  onDelete?: (id: string) => void;
}

export const EmployeeList = ({
  employees,
  loading = false,
  onEdit,
  onDelete,
}: EmployeeListProps) => {
  if (employees.length === 0) {
    return (
      <Card>
        <p className={styles.noData}>No employees found</p>
      </Card>
    );
  }

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Join Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.department}</td>
              <td>{employee.position}</td>
              <td>{formatCurrency(employee.salary)}</td>
              <td>{formatDate(employee.joinDate)}</td>
              <td>
                <div className={styles.actionButtons}>
                  {onEdit && (
                    <Button
                      onClick={() => onEdit(employee)}
                      variant="secondary"
                      disabled={loading}
                    >
                      Edit
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      onClick={() => onDelete(employee.id)}
                      variant="danger"
                      disabled={loading}
                    >
                      Delete
                    </Button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

'use client';

import { useState, FormEvent } from 'react';
import { Employee, CreateEmployeeDTO } from '@/types/employee';
import { DEPARTMENTS, POSITIONS } from '@/lib/constants';
import { isValidEmail } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import styles from '@/styles/components.module.css';

interface EmployeeFormProps {
  onSubmit: (employee: CreateEmployeeDTO) => Promise<void>;
  loading?: boolean;
  initialData?: Employee;
}

export const EmployeeForm = ({
  onSubmit,
  loading = false,
  initialData,
}: EmployeeFormProps) => {
  const [formData, setFormData] = useState<CreateEmployeeDTO>({
    name: initialData?.name || '',
    email: initialData?.email || '',
    department: initialData?.department || '',
    position: initialData?.position || '',
    salary: initialData?.salary || 0,
    joinDate: initialData?.joinDate || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.department) {
      newErrors.department = 'Department is required';
    }

    if (!formData.position) {
      newErrors.position = 'Position is required';
    }

    if (formData.salary <= 0) {
      newErrors.salary = 'Salary must be greater than 0';
    }

    if (!formData.joinDate) {
      newErrors.joinDate = 'Join date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'salary' ? Number(value) : value,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      await onSubmit(formData);
      setFormData({
        name: '',
        email: '',
        department: '',
        position: '',
        salary: 0,
        joinDate: '',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.formGroup}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter employee name"
          disabled={loading}
        />
        {errors.name && <span className={styles.error}>{errors.name}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email"
          disabled={loading}
        />
        {errors.email && <span className={styles.error}>{errors.email}</span>}
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="">Select Department</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && (
            <span className={styles.error}>{errors.department}</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="position">Position</label>
          <select
            id="position"
            name="position"
            value={formData.position}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="">Select Position</option>
            {POSITIONS.map((pos) => (
              <option key={pos} value={pos}>
                {pos}
              </option>
            ))}
          </select>
          {errors.position && (
            <span className={styles.error}>{errors.position}</span>
          )}
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="salary">Salary</label>
          <input
            type="number"
            id="salary"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="0"
            min="0"
            disabled={loading}
          />
          {errors.salary && <span className={styles.error}>{errors.salary}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="joinDate">Join Date</label>
          <input
            type="date"
            id="joinDate"
            name="joinDate"
            value={formData.joinDate}
            onChange={handleChange}
            disabled={loading}
          />
          {errors.joinDate && (
            <span className={styles.error}>{errors.joinDate}</span>
          )}
        </div>
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? 'Saving...' : 'Save Employee'}
      </Button>
    </form>
  );
};

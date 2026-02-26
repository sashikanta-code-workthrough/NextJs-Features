export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const DEPARTMENTS = ['Engineering', 'Sales', 'Marketing', 'HR', 'Finance', 'Operations'];

export const POSITIONS = ['Manager', 'Senior Developer', 'Junior Developer', 'Designer', 'Analyst', 'Executive'];

export const ERROR_MESSAGES = {
  FETCH_ERROR: 'Failed to fetch data',
  CREATE_ERROR: 'Failed to create employee',
  UPDATE_ERROR: 'Failed to update employee',
  DELETE_ERROR: 'Failed to delete employee',
  VALIDATION_ERROR: 'Validation failed',
};

export const SUCCESS_MESSAGES = {
  CREATED: 'Employee created successfully',
  UPDATED: 'Employee updated successfully',
  DELETED: 'Employee deleted successfully',
};

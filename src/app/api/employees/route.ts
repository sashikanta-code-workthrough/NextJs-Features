import { NextRequest, NextResponse } from 'next/server';
import { Employee, CreateEmployeeDTO, ApiResponse } from '@/types/employee';

// Mock database - in production, use a real database
const employeesDb: Map<string, Employee> = new Map();

// Initialize with sample data
if (employeesDb.size === 0) {
  employeesDb.set('1', {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    department: 'Engineering',
    position: 'Senior Developer',
    salary: 120000,
    joinDate: '2022-01-15',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  employeesDb.set('2', {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    department: 'Sales',
    position: 'Manager',
    salary: 100000,
    joinDate: '2021-06-20',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export async function GET(): Promise<NextResponse<ApiResponse<Employee[]>>> {
  try {
    const employees = Array.from(employeesDb.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return NextResponse.json({
      success: true,
      message: 'Employees fetched successfully',
      data: employees,
    });
  } catch (error) {
    console.error('Error fetching employees:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch employees',
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<Employee>>> {
  try {
    const body = await request.json();
    const { name, email, department, position, salary, joinDate } = body as CreateEmployeeDTO;

    // Validation
    if (!name || !email || !department || !position || !salary || !joinDate) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          error: 'All fields are required',
        },
        { status: 400 }
      );
    }

    // Check for duplicate email
    const emailExists = Array.from(employeesDb.values()).some(
      (emp) => emp.email === email
    );
    if (emailExists) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          error: 'Email already exists',
        },
        { status: 400 }
      );
    }

    const newEmployee: Employee = {
      id: generateId(),
      name,
      email,
      department,
      position,
      salary: Number(salary),
      joinDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    employeesDb.set(newEmployee.id, newEmployee);

    return NextResponse.json(
      {
        success: true,
        message: 'Employee created successfully',
        data: newEmployee,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating employee:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to create employee',
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { Employee, UpdateEmployeeDTO, ApiResponse } from '@/types/employee';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse<ApiResponse<Employee>>> {
  try {
    const id = params.id;

    // Mock data access - in production use real database
    const mockEmployee: Employee = {
      id,
      name: 'Mock Employee',
      email: `employee${id}@example.com`,
      department: 'Engineering',
      position: 'Developer',
      salary: 80000,
      joinDate: '2023-01-01',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: 'Employee fetched successfully',
      data: mockEmployee,
    });
  } catch (error) {
    console.error('Error fetching employee:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch employee',
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse<ApiResponse<Employee>>> {
  try {
    const id = params.id;
    const body = await request.json();
    const updates = body as UpdateEmployeeDTO;

    // Validation
    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          error: 'No fields to update',
        },
        { status: 400 }
      );
    }

    // Mock update - in production use real database
    const updatedEmployee: Employee = {
      id,
      name: updates.name || 'Mock Employee',
      email: updates.email || `employee${id}@example.com`,
      department: updates.department || 'Engineering',
      position: updates.position || 'Developer',
      salary: updates.salary || 80000,
      joinDate: updates.joinDate || '2023-01-01',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: 'Employee updated successfully',
      data: updatedEmployee,
    });
  } catch (error) {
    console.error('Error updating employee:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to update employee',
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse<ApiResponse<void>>> {
  try {
    const id = params.id;

    // Mock delete - in production use real database
    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          error: 'Employee ID is required',
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Employee deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting employee:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to delete employee',
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

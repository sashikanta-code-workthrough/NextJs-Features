# Employee Management System - Next.js Implementation

A complete, scalable employee management application built with Next.js 16, TypeScript, and React 19.

## 📁 Project Structure

```
src/
├── app/                           # Next.js App Router
│   ├── (dashboard)/              # Route group for dashboard
│   │   ├── employees/
│   │   │   ├── page.tsx          # Employee list & management page
│   │   │   └── page.module.css
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── profile/
│   │   │   └── page.tsx
│   │   └── layout.tsx            # Dashboard layout with navigation
│   │
│   ├── (auth)/                   # Route group for auth
│   │   ├── login/
│   │   ├── register/
│   │   └── layout.tsx
│   │
│   ├── api/
│   │   ├── employees/
│   │   │   ├── route.ts          # GET all, POST create
│   │   │   └── [id]/
│   │   │       └── route.ts      # GET, PUT, DELETE specific employee
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── register/
│   │   └── users/                # Placeholder for future user endpoints
│   │
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   ├── globals.css
│   └── favicon.ico
│
├── components/                   # Reusable React components
│   ├── ui/                       # Base UI components
│   │   ├── Button.tsx            # Customizable button with variants
│   │   ├── Card.tsx              # Card container component
│   │   └── .gitkeep
│   │
│   ├── forms/                    # Form components
│   │   ├── EmployeeForm.tsx      # Employee CRUD form with validation
│   │   └── .gitkeep
│   │
│   ├── layout/                   # Layout/structural components
│   │   ├── Navigation.tsx        # Main navigation bar
│   │   ├── EmployeeList.tsx      # Employee table display
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   └── .gitkeep
│   │
│   └── common/                   # Common/utility components
│       ├── LoadingSpinner.tsx    # Loading state component
│       ├── MessageAlert.tsx      # Error/success messages
│       └── .gitkeep
│
├── lib/                          # Utility functions & helpers
│   ├── constants.ts              # App-wide constants & messages
│   ├── utils.ts                  # Utility functions (format, validation)
│   ├── types.ts                  # Type definitions
│   ├── validation.ts
│   └── .gitkeep
│
├── hooks/                        # Custom React hooks
│   ├── useEmployee.ts            # Employee CRUD hook with state management
│   ├── useFetch.ts
│   ├── useLocalStorage.ts
│   └── .gitkeep
│
├── services/                     # API service layer
│   ├── api.client.ts             # HTTP client wrapper (fetch-based)
│   ├── employee.service.ts       # Employee API service
│   ├── auth.service.ts
│   ├── user.service.ts
│   └── .gitkeep
│
├── store/                        # State management (optional)
│   ├── store.ts
│   ├── hooks.ts
│   └── slices/
│
├── styles/                       # Global styles
│   ├── components.module.css     # Reusable component styles
│   ├── navigation.module.css     # Navigation styles
│   ├── variables.css
│   ├── animations.css
│   └── .gitkeep
│
├── types/                        # TypeScript type definitions
│   ├── employee.ts               # Employee interfaces & DTOs
│   ├── user.ts
│   ├── product.ts
│   ├── api.ts
│   └── .gitkeep
│
└── middleware.ts                 # Next.js middleware (auth, redirects)
```

## 🚀 Features

### Employee Management
- **Create Employee**: Add new employees with full details
- **Read Employees**: View all employees in a sortable table
- **Update Employee**: Edit existing employee information
- **Delete Employee**: Remove employees from the system

### Form Validation
- Real-time email validation
- Required field validation
- Salary validation (must be > 0)
- Custom error messages

### API Integration
- RESTful API endpoints for employee CRUD operations
- Error handling and success notifications
- Type-safe API client

### UI/UX
- Responsive design (mobile & desktop)
- Loading spinners for async operations
- Error and success message alerts
- Clean, modern component-based UI
- Navigation bar with links

## 📋 Key Files

### Services
- **`api.client.ts`**: Generic HTTP client with GET, POST, PUT, DELETE, PATCH methods
- **`employee.service.ts`**: Employee-specific API calls using the client

### Hooks
- **`useEmployee.ts`**: Main hook for managing employee data and operations
  - State: employees, loading, error, success
  - Methods: fetchEmployees, createEmployee, updateEmployee, deleteEmployee

### Components
- **`EmployeeForm.tsx`**: Form for creating/editing employees with validation
- **`EmployeeList.tsx`**: Table displaying all employees with action buttons
- **`Button.tsx`**: Reusable button with variants (primary, secondary, danger)
- **`Card.tsx`**: Container component for content sections
- **`Navigation.tsx`**: Top navigation bar
- **`LoadingSpinner.tsx`**: Loading indicator
- **`MessageAlert.tsx`**: Error and success message displays

### API Routes
- **`/api/employees`**: GET (fetch all), POST (create)
- **`/api/employees/[id]`**: GET (fetch one), PUT (update), DELETE (delete)

## 🔧 Technologies

- **Next.js 16**: React framework with App Router
- **React 19**: UI library
- **TypeScript**: Type safety
- **CSS Modules**: Scoped styling
- **Fetch API**: HTTP requests

## 📝 Sample Data

The application comes with sample employees:
1. John Doe - Senior Developer at Engineering
2. Jane Smith - Manager at Sales

## 🎯 Usage

### Navigate to Employees Page
```
http://localhost:3000/employees
```

### Create Employee
1. Click "Add Employee" button
2. Fill in the form
3. Click "Save Employee"

### Edit Employee
1. Click "Edit" button on any employee row
2. Modify the form fields
3. Click "Save Employee"

### Delete Employee
1. Click "Delete" button on any employee row
2. Confirm the deletion

## 🔐 Type Safety

All data structures are TypeScript interfaces:
```typescript
Employee {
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
```

## 📱 Responsive Design

- Mobile-first approach
- Responsive grid layouts
- Touch-friendly buttons
- Optimized table display for smaller screens

## 🚦 State Management

Uses React hooks for state management:
- Local component state with `useState`
- Side effects with `useEffect`
- Context and custom hooks for complex logic

## 🧪 Testing

Ready for integration with testing libraries:
- Jest for unit tests
- React Testing Library for component tests
- Playwright/Cypress for E2E tests

## 📦 Future Enhancements

- Authentication system
- Database integration (PostgreSQL, MongoDB)
- Advanced filtering and sorting
- Export to CSV/PDF
- Pagination
- Search functionality
- Role-based access control
- Activity logging

## 📞 API Response Format

All API responses follow a consistent format:

```typescript
{
  success: boolean;
  message: string;
  data?: Employee | Employee[];
  error?: string;
}
```

## 🎨 Styling

- CSS Modules for component-scoped styles
- Responsive breakpoints at 768px
- Color scheme:
  - Primary: #0070f3 (Blue)
  - Danger: #dc3545 (Red)
  - Secondary: #6c757d (Gray)
  - Success: #28a745 (Green)

## 🔄 Development Workflow

1. **Create Component**: Add to appropriate folder in `/components`
2. **Add Styles**: Create corresponding `.module.css` file
3. **Create Service**: Add API calls in `/services`
4. **Create Hook**: Use service in custom hook in `/hooks`
5. **Create Page**: Use hook and components in pages

## 📚 Learning Resources

This project demonstrates:
- Next.js 13+ App Router
- Server and Client Components
- API Routes
- TypeScript best practices
- Component composition
- State management with hooks
- Form validation
- Error handling
- Responsive design

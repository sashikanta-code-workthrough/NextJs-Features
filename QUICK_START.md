# Quick Start Guide - Employee Management System

## ⚡ Getting Started

### 1. Start the Development Server
```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

### 2. Navigate to Employees Page
Open in your browser:
```
http://localhost:3000/employees
```

### 3. Try the Features

#### Add an Employee
1. Click "Add Employee" button
2. Fill in the form:
   - **Name**: Any name (required)
   - **Email**: Valid email address (required)
   - **Department**: Select from dropdown (Engineering, Sales, Marketing, HR, Finance, Operations)
   - **Position**: Select from dropdown (Manager, Senior Developer, Junior Developer, Designer, Analyst, Executive)
   - **Salary**: Enter amount in USD (required, must be > 0)
   - **Join Date**: Select a date (required)
3. Click "Save Employee"
4. Success message will appear

#### View Employees
- All employees are displayed in a table
- Table shows: Name, Email, Department, Position, Salary, Join Date
- Salary is formatted as USD currency
- Join Date is formatted as readable format

#### Edit an Employee
1. Click "Edit" button on any employee row
2. Form will populate with employee data
3. Make changes
4. Click "Save Employee"
5. Table updates automatically

#### Delete an Employee
1. Click "Delete" button on any employee row
2. Confirm deletion in the popup
3. Employee removed from table
4. Success message appears

## 📱 Responsive Design

The application is fully responsive:
- **Desktop**: Full table view with all columns
- **Tablet**: Optimized layout with adjusted spacing
- **Mobile**: Stacked layout with touch-friendly buttons

## 🎨 UI Components Overview

### Button Component
```tsx
<Button variant="primary" onClick={handleClick}>
  Click Me
</Button>
```
Variants: `primary` | `secondary` | `danger`

### Card Component
```tsx
<Card title="Card Title">
  Content goes here
</Card>
```

### Loading Spinner
Shows during API calls:
```tsx
<LoadingSpinner />
```

### Message Alerts
```tsx
<ErrorMessage message="Error occurred" onClose={() => {}} />
<SuccessMessage message="Success!" onClose={() => {}} />
```

## 🔄 API Endpoints

### Get All Employees
```
GET /api/employees
```
Response:
```json
{
  "success": true,
  "message": "Employees fetched successfully",
  "data": [...]
}
```

### Create Employee
```
POST /api/employees
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "department": "Engineering",
  "position": "Senior Developer",
  "salary": 120000,
  "joinDate": "2024-01-15"
}
```

### Update Employee
```
PUT /api/employees/:id
```

### Delete Employee
```
DELETE /api/employees/:id
```

## 📋 Form Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| Name | Text | Yes | Non-empty |
| Email | Email | Yes | Valid email format |
| Department | Select | Yes | Must be selected |
| Position | Select | Yes | Must be selected |
| Salary | Number | Yes | Must be > 0 |
| Join Date | Date | Yes | Must be selected |

## ⚠️ Error Handling

The application handles errors gracefully:
- **Network errors**: Shows error message
- **Validation errors**: Shows field-specific errors
- **API errors**: Displays server error messages
- **Auto-clear**: Messages can be manually closed

## 🧪 Sample Data

Pre-populated with 2 sample employees:
1. **John Doe** - Senior Developer at Engineering (Salary: $120,000)
2. **Jane Smith** - Manager at Sales (Salary: $100,000)

## 🛠️ File Structure Quick Reference

```
Components Used:
- EmployeeForm.tsx (Create/Edit)
- EmployeeList.tsx (Display)
- Navigation.tsx (Top nav)
- Button.tsx (Reusable button)
- Card.tsx (Container)
- LoadingSpinner.tsx (Loading state)
- MessageAlert.tsx (Error/Success)

Hooks Used:
- useEmployee.ts (Main hook)

Services:
- employee.service.ts (API calls)
- api.client.ts (HTTP wrapper)

Styles:
- components.module.css
- navigation.module.css
- page.module.css (Employee page)
```

## 🔗 Navigation

| Link | Route | Description |
|------|-------|-------------|
| Employees | `/employees` | Main employee management page |
| Dashboard | `/dashboard` | Dashboard overview |
| Profile | `/profile` | User profile page |
| Home | `/` | Home page |

## 🎯 Common Tasks

### Add Form Field
1. Add field to `EmployeeForm.tsx` state
2. Add input element in JSX
3. Add validation logic
4. Add style if needed

### Create New Component
1. Create file in `/components/[category]/`
2. Make it a client component with `'use client'`
3. Add props interface
4. Import required styles
5. Use in pages/components

### Add API Endpoint
1. Create route file in `/app/api/[resource]/`
2. Export GET, POST, PUT, DELETE functions
3. Add request validation
4. Handle errors
5. Return consistent response format

## 📞 Debug Tips

- **Check Console**: Browser console shows errors
- **Network Tab**: See API requests and responses
- **React DevTools**: Inspect component state and props
- **Loading State**: Ensure buttons show loading indicator
- **Error Messages**: Check if error messages display correctly

## ✅ Testing Checklist

- [ ] Form validation works
- [ ] Create new employee
- [ ] Edit existing employee
- [ ] Delete employee with confirmation
- [ ] Error messages display correctly
- [ ] Success messages appear
- [ ] Responsive on mobile
- [ ] Navigation works
- [ ] Table displays all columns
- [ ] Loading state shows during API calls

## 🚀 Performance Tips

- Components are optimized with memoization
- Styles use CSS Modules for zero runtime cost
- API client uses fetch (no extra dependencies)
- Images are optimized (use Next.js Image component)

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

---

**Happy coding! 🎉**

For detailed information, see `EMPLOYEE_MANAGEMENT_README.md`

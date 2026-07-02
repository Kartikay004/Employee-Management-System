import { Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";

import AdminDashboard from "./pages/admin/Dashboard";
import AdminEmployees from "./pages/admin/Employees";
import AdminDepartments from "./pages/admin/Departments";
import AdminUsers from "./pages/admin/Users";

import EmployeeDashboard from "./pages/employee/Dashboard";
import EmployeeEmployees from "./pages/employee/Employees";
import EmployeeDepartments from "./pages/employee/Departments";
import Profile from "./pages/employee/Profile";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>

      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRole="Admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/employees"
        element={
          <ProtectedRoute allowedRole="Admin">
            <AdminEmployees />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/departments"
        element={
          <ProtectedRoute allowedRole="Admin">
            <AdminDepartments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRole="Admin">
            <AdminUsers />
          </ProtectedRoute>
        }
      />

      {/* Employee Routes */}

      <Route
        path="/employee/dashboard"
        element={
          <ProtectedRoute allowedRole="Employee">
            <EmployeeDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employee/employees"
        element={
          <ProtectedRoute allowedRole="Employee">
            <EmployeeEmployees />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employee/departments"
        element={
          <ProtectedRoute allowedRole="Employee">
            <EmployeeDepartments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employee/profile"
        element={
          <ProtectedRoute allowedRole="Employee">
            <Profile />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;

import { Routes, Route, Navigate } from "react-router-dom";

// Login page import
import Login from "./features/auth/pages/Login";

// Dashboard layout import
import DashboardLayout from "./layouts/DashboardLayout";

// Protected route import
import ProtectedRoute from "./features/auth/components/ProtectedRoute";

// Dashboard pages import
import Dashboard from "./features/dashboard/pages/Dashboard";
import Users from "./features/users/pages/Users";
import Documents from "./features/documents/pages/Documents";
import Settings from "./features/settings/pages/Settings";

import PublicRoute from "./features/auth/components/PublicRoute";

function App() {
  return (
    <Routes>
      {/* Login page - bina login ke bhi accessible */}
      {/* Public routes */}
<Route element={<PublicRoute />}>
  <Route path="/login" element={<Login />} />
</Route>

      {/* Saare dashboard pages protected rahenge */}
      <Route element={<ProtectedRoute />}>

        {/* Common layout: Sidebar + Navbar */}
        <Route path="/" element={<DashboardLayout />}>

          {/* Default URL ko Dashboard par bhejo */}
          <Route
            index
            element={<Navigate to="/dashboard" replace />}
          />

          {/* Dashboard page */}
          <Route path="dashboard" element={<Dashboard />} />

          {/* Users page */}
          <Route path="users" element={<Users />} />

          {/* Documents page */}
          <Route path="documents" element={<Documents />} />

          {/* Settings page */}
          <Route path="settings" element={<Settings />} />

        </Route>
      </Route>

      {/* Unknown URL ko Login par bhejo */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;

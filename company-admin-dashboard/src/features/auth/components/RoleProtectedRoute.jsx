import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../../../context/AuthContext";

import { hasPermission } from "../../../constants/permissions";

function RoleProtectedRoute({ permission }) {
  // Current logged-in user
  const { user } = useAuth();

  // Permission check karo
  const allowed = hasPermission(user, permission);

  // Permission nahi hai toh Dashboard par bhejo
  if (!allowed) {
    return <Navigate to="/dashboard" replace />;
  }

  // Permission hai toh requested page dikhao
  return <Outlet />;
}

export default RoleProtectedRoute;
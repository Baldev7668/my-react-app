
import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../../../context/AuthContext";

function ProtectedRoute() {
  // Browser ke localStorage se token nikalo
// Global authentication state access karo
const { isAuthenticated } = useAuth();

// Login nahi hai toh Login page par bhejo
if (!isAuthenticated) {
  return <Navigate to="/login" replace />;
}

  // Token hai toh requested page render hone do
  return <Outlet />;
}

export default ProtectedRoute;

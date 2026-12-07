
import { Navigate, Outlet } from "react-router-dom";

// Authentication context import
import { useAuth } from "../../../context/AuthContext";

function PublicRoute() {
  // Login status check karo
  const { isAuthenticated } = useAuth();

  // Already login hai toh Dashboard par bhejo
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  // Login nahi hai toh public page render karo
  return <Outlet />;
}

export default PublicRoute;

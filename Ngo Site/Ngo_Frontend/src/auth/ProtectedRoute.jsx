import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext"; // Pointing to the new hook file

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();
  const location = useLocation();

  // 1. Check if user exists
  if (!user) {
    // Redirect to admin login, but save the current location 
    // so the admin can be sent back here after logging in.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. Check for specific role requirements (e.g., 'admin')
  // This ensures a regular user (if you add them later) cannot access /admin/dashboard
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  // 3. If all checks pass, render the requested page
  return children;
};

export default ProtectedRoute;
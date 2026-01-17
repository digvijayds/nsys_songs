import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  // Check if the value exists in session storage
  const isAuthenticated = sessionStorage.getItem("value") === "true";

  // console.log("Session Authenticated:", isAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;

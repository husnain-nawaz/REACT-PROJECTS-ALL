import React from "react";
import { Navigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext.jsx";

export default function ProtectedRoute({ children }) {
  const { isAdmin } = useBooking();
  if (!isAdmin) return <Navigate to="/admin/login" replace />;
  return children;
}

import { ReactNode } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

interface Props {
  children: ReactNode;
  role?: string;
}

export default function ProtectedRoute({ children, role }: Props) {
  const auth = useSelector((state: any) => state.auth);
  const token = localStorage.getItem("token");

  // Check if token exists in localStorage
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // If auth state is not loaded but token exists, allow access (token will be validated by API)
  if (!auth?.token && token) {
    return <>{children}</>;
  }

  // Check role if specified
  if (role && auth?.role) {
    const userRole = auth.role.toUpperCase();
    const requiredRole = role.toUpperCase();
    if (userRole !== requiredRole) {
      return <Navigate to="/" replace />;
    }
  }

  return <>{children}</>;
}

import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ userRole, children }) {
  if (!userRole) {
    return <Navigate to="/" />;
  }
  return children;
}
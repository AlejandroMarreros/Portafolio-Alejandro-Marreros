import { Navigate } from "react-router-dom";

export default function SessionGuard({ isAdmin, children }) {
  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
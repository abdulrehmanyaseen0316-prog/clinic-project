import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function ProtectedRoute({ children, admin }) {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return <p className="center">Loading...</p>;
  if (!user) return <Navigate to="/login" />;
  if (admin && !isAdmin) return <Navigate to="/" />;
  return children;
}

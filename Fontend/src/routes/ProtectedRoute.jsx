import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/common/Loader";

export default function ProtectedRoute({ allowRoles }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="mx-auto max-w-6xl px-4 py-6"><Loader /></div>;
  if (!user) return <Navigate to="/login" replace />;

  if (allowRoles && Array.isArray(allowRoles) && !allowRoles.includes(user.role)) {
    // redirect to role home
    const home = user.role === "admin" ? "/admin" : user.role === "doctor" ? "/doctor" : "/user";
    return <Navigate to={home} replace />;
  }
  return <Outlet />;
}

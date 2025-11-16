import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext.tsx";

function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) return <div></div>

  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}

export default ProtectedRoute;

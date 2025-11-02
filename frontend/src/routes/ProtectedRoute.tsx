import { Navigate, Outlet } from "react-router-dom";
// import { useAuth } from "@/context/AuthContext";

function ProtectedRoute() {
//   const { user } = useAuth();
  const user = {email: 'hello@email.com', name: 'John Doe'}

  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}

export default ProtectedRoute;

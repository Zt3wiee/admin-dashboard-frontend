import { Navigate, Outlet } from "react-router-dom";
import { isloggedIn } from "../auth/auth";


export default function ProtectedRoute() {
  if (!isloggedIn()) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

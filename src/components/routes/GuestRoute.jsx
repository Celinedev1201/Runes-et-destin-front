import { Navigate } from "react-router";
import { getUser, isLogged } from "../../services/AuthService";

export default function GuestRoute({ children }) {
  const user = getUser();

  if (isLogged() && user?.role === "admin") {
    return <Navigate to="/dashboard-admin" replace />;
  }

  if (isLogged() && user?.role === "member") {
    return <Navigate to="/dashboard-membre" replace />;
  }

  return children;
}
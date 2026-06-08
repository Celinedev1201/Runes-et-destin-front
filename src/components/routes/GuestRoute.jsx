import { Navigate } from "react-router";
import { getUser, isLogged } from "../../services/AuthService";

export default function GuestRoute({ children }) {
  const logged = isLogged();
  const user = getUser();

  if (logged && user?.role === "admin") {
    return <Navigate to="/admin" replace />;
  }

  if (logged && user?.role === "member") {
    return <Navigate to="/dashboard-membre" replace />;
  }

  return children;
}
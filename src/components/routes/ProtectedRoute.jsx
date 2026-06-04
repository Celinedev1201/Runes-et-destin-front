import { Navigate } from "react-router";
import { getUser, isLogged } from "../../services/AuthService";

export default function ProtectedRoute({ children, role }) {
  const user = getUser();

  if (!isLogged()) {
    return <Navigate to="/connexion" replace />;
  }

  if (role && user?.role !== role) {
    return <Navigate to="/connexion" replace />;
  }

  return children;
}
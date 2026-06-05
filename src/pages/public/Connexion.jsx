import { Navigate } from "react-router";

import HomeFooter from "../../components/pages/home/HomeFooter";
import LoginForm from "../../components/forms/LoginForm";

import useLogin from "../../hooks/UseLogin";
import { getUser } from "../../services/AuthService";

export default function Connexion() {
  const login = useLogin();
  const user = getUser();

  if (user?.role === "admin") {
    return <Navigate to="/admin" replace />;
  }

  if (user?.role === "member") {
    return <Navigate to="/dashboard-membre" replace />;
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 block">
        <img
          src="../../../src/assets/images/fond_connexion.png"
          alt="Connexion"
          className="h-full w-full object-cover object-top"
        />
      </div>

      <section className="relative z-10 flex min-h-screen items-center">
        <div className="flex w-full justify-center lg:justify-end lg:pr-[32%]">
          <LoginForm login={login} />
        </div>
      </section>

      <div className="absolute bottom-0 left-0 z-20 w-full">
        <HomeFooter />
      </div>
    </main>
  );
}

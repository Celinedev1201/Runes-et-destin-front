import { NavLink, useNavigate } from "react-router";
import { logout } from "../../../services/AuthService";

export default function MemberMobileFooter() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/connexion", { replace: true });
  }

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#EFBB6F]/20 bg-[#050B18] p-3 lg:hidden">
      <nav className="flex items-center justify-around gap-2 overflow-x-auto">
        <NavLink
          to="/dashboard-membre"
          end
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm whitespace-nowrap transition ${
              isActive
                ? "border border-[#EFBB6F]/40 bg-[#EFBB6F]/15 text-[#EFBB6F]"
                : "text-white/80 hover:text-[#EFBB6F]"
            }`
          }
        >
          Mes tirages
        </NavLink>

        <NavLink
          to="/dashboard-membre/modifier-mot-de-passe"
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm whitespace-nowrap transition ${
              isActive
                ? "border border-[#EFBB6F]/40 bg-[#EFBB6F]/15 text-[#EFBB6F]"
                : "text-white/80 hover:text-[#EFBB6F]"
            }`
          }
        >
          Mot de passe
        </NavLink>

        <NavLink
          to="/dashboard-membre/supprimer-compte"
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm whitespace-nowrap transition ${
              isActive
                ? "border border-[#EFBB6F]/40 bg-[#EFBB6F]/15 text-[#EFBB6F]"
                : "text-white/80 hover:text-[#EFBB6F]"
            }`
          }
        >
          Supprimer
        </NavLink>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg px-3 py-2 text-sm whitespace-nowrap text-white/80 transition hover:text-[#EFBB6F]"
        >
          Déconnexion
        </button>
      </nav>
    </footer>
  );
}

import { useNavigate } from "react-router";
import ButtoGold from "../../../components/buttons/ButtonGold";
import SidebarButton from "../../../components/buttons/SidebarButton";
import { logout } from "../../../services/AuthService";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/connexion", { replace: true });
  };

  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-[#EFBB6F]/20 bg-[#050B18] px-5 py-6 lg:flex lg:flex-col">
      <div className="flex-1">
        <div className="mb-10">
          <h3 className="uppercase text-[#EFBB6F]">Dashboard</h3>

          <p className="mt-2 text-xs uppercase tracking-[0.25em] text-white/50">
            Administration
          </p>
        </div>

        <nav className="flex flex-col gap-2">
          <SidebarButton to="/admin" icon="▦">
            Dashboard
          </SidebarButton>

          <SidebarButton to="/admin/users" icon="👥">
            Utilisateurs
          </SidebarButton>

          <SidebarButton to="/admin/runes" icon="ᚠ">
            Runes
          </SidebarButton>

          <SidebarButton to="/admin/tirages" icon="ᚱ">
            Tirages
          </SidebarButton>
        </nav>
      </div>

      <ButtoGold onClick={handleLogout} text="Déconnexion" />
    </aside>
  );
}

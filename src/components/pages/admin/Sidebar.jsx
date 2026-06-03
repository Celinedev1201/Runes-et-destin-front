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
    <aside className="hidden min-h-screen w-72 shrink-0 border-r border-[#EFBB6F]/20 bg-[#050B18] px-5 py-6 lg:flex lg:flex-col">
      <div className="mb-10">
        <h2 className=" uppercase text-3xl! text-[#EFBB6F]">dashboard</h2>

        <p className="mt-2 text-xs uppercase tracking-[0.25em] text-white/50">
          Administration
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        <SidebarButton to="/dashboard-admin" icon="▦">
          Dashboard
        </SidebarButton>
      </nav>
      <ButtoGold onClick={handleLogout} text="Déconnexion" />
    </aside>
  );
}

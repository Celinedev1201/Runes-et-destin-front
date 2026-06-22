import { useNavigate } from "react-router";

import ButtonGold from "../../../components/buttons/ButtonGold";
import SidebarButton from "../../../components/buttons/SidebarButton";
import { logout } from "../../../services/AuthService";

export default function SidebarMembre() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/connexion", { replace: true });
  }

  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 overflow-hidden border-r border-[#EFBB6F]/20 bg-[#050B18] px-5 py-6 lg:flex lg:flex-col">
      <div className="mb-10">
        <h3 className="uppercase text-[#EFBB6F]">Dashboard</h3>

        <p className="mt-2 text-xs uppercase tracking-[0.25em] text-white/50">
          Espace membre
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        <SidebarButton to="/dashboard-membre" icon="▦">
          Mes tirages
        </SidebarButton>

        <SidebarButton to="/dashboard-membre/modifier-mot-de-passe" icon="🔑">
          Mot de passe
        </SidebarButton>

        <SidebarButton to="/dashboard-membre/supprimer-compte" icon="🗑️">
          Supprimer mon compte
        </SidebarButton>
      </nav>

      <ButtonGold onClick={handleLogout} text="Déconnexion" />
    </aside>
  );
}

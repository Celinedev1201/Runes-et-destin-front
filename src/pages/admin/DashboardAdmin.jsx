import { getUser } from "../../services/AuthService";
import AdminStats from "../../components/pages/admin/AdminStats";
import LastMembers from "../../components/pages/admin/LastMembers";
import LastDraws from "../../components/pages/admin/LastDraws";
import RunesAdmin from "../../components/pages/admin/RunesAdmin";
import DrawAdmin from "../../components/pages/admin/DrawAdmin";

export default function DashboardAdmin() {
  const user = getUser();

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 px-6 py-5 shadow-xl">
        <h1 className="font-serif text-4xl text-white md:text-5xl">
          Bienvenue, {user?.firstname || "Admin"}
          <span className="ml-3 text-[#EFBB6F]">✦</span>
        </h1>

        <p className="mt-2 text-sm text-white/60">
          Voici un aperçu général de votre activité.
        </p>
      </header>

      <AdminStats />

      <div className="grid gap-6 xl:grid-cols-2">
        <LastMembers />
        <LastDraws />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <RunesAdmin />
        <DrawAdmin />
      </div>
    </div>
  );
}

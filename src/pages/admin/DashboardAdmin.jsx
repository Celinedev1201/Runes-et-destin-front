import Sidebar from "../../components/pages/admin/Sidebar";
import AdminStats from "../../components/pages/admin/AdminStats";
import LastSales from "../../components/pages/admin/LastSales";
import DrawAdmin from "../../components/pages/admin/DrawAdmin";
import RunesAdmin from "../../components/pages/admin/RunesAdmin";

export default function DashboardAdmin() {
  return (
    <main className="min-h-screen pt-6 text-white">
      <div className="flex min-h-screen pt-6">
        <Sidebar />

        <section className="flex-1 px-6 py-8 lg:px-10">
          <div className="mb-8">
            <h1 className="font-serif text-3xl text-white md:text-4xl">
              Bienvenue, Admin <span className="text-[#EFBB6F]">✦</span>
            </h1>

            <p className="mt-2 text-sm text-white/70">
              Voici un aperçu de votre activité.
            </p>
          </div>

          <div className="space-y-8">
            <AdminStats />
            <LastSales />

            <div className="grid gap-6 lg:grid-cols-2">
              <DrawAdmin />
              <RunesAdmin />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

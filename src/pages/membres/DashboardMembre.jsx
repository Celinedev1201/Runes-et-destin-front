import Sidebar from "../../components/pages/membre/SidebarMembre";


export default function DashboardMembre() {
  return (
    <main className="min-h-screen pt-6 text-white">
      <div className="flex min-h-screen pt-6">
        <Sidebar />

        <section className="flex-1 px-6 py-8 lg:px-10">
          <div className="mb-8">
            <h1 className="font-serif text-3xl text-white md:text-4xl">
              Bienvenue, Membre <span className="text-[#EFBB6F]">✦</span>
            </h1>

            <p className="mt-2 text-sm text-white/70">
              Voici un aperçu de votre activité.
            </p>
          </div>

          <div className="space-y-8">
            <h1 className="font-serif text-2xl text-white md:text-3xl">
              coucou
            </h1>
          </div>
        </section>
      </div>
    </main>
  );
}
import { useEffect, useState } from "react";
import Sidebar from "../../components/pages/membre/SidebarMembre";
import MemberResultsTable from "../../components/tables/MemberResultsTable";
import {
  deleteMemberResult,
  getMemberResults,
} from "../../services/MemberResultService";

export default function DashboardMembre() {
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadResults() {
    setLoading(true);

    const response = await getMemberResults();

    if (response.success) {
      setResults(response.results);
    } else {
      setMessage(response.message || "Impossible de charger vos tirages.");
    }

    setLoading(false);
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Voulez-vous vraiment supprimer ce tirage ?",
    );

    if (!confirmDelete) {
      return;
    }

    const response = await deleteMemberResult(id);

    if (response.success) {
      setResults((currentResults) =>
        currentResults.filter((result) => result.id !== id),
      );
      setMessage("Tirage supprimé avec succès.");
    } else {
      setMessage(response.message || "Erreur lors de la suppression.");
    }
  }

  useEffect(() => {
    loadResults();
  }, []);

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

          <section className="rounded-2xl border border-[#EFBB6F]/20 bg-[#070F24]/70 p-6">
            <div className="mb-6">
              <h2 className="font-serif text-2xl text-[#EFBB6F]">
                Historique de vos tirages
              </h2>

              <p className="mt-2 text-sm text-white/60">
                Retrouvez ici vos tirages enregistrés.
              </p>
            </div>

            {message && (
              <p className="mb-4 rounded-xl border border-[#EFBB6F]/20 bg-black/20 px-4 py-3 text-sm text-white/80">
                {message}
              </p>
            )}

            <MemberResultsTable
              results={results}
              loading={loading}
              onDelete={handleDelete}
            />
          </section>
        </section>
      </div>
    </main>
  );
}

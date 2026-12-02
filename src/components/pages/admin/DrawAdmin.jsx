import { useEffect, useState } from "react";
import AdminResultsTable from "../../tables/AdminResultsTable";
import {
  deleteAdminResult,
  getAdminResults,
} from "../../../services/AdminResultService";

export default function DrawAdmin() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Voulez-vous vraiment supprimer ce tirage ?",
    );

    if (!confirmDelete) {
      return;
    }

    const response = await deleteAdminResult(id);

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
    let active = true;
    getAdminResults().then((response) => {
      if (!active) return;
      if (response.success) {
        setResults(response.results);
      } else {
        setMessage(response.message || "Impossible de charger les tirages.");
      }
      setLoading(false);
    });
    return () => { active = false; };
  }, []);

  return (
    <section className="space-y-6">
      <header className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 px-6 py-5 shadow-xl">
        <h1 className="font-serif text-4xl text-white md:text-5xl">
          Gestion des tirages
          <span className="ml-3 text-[#EFBB6F]">✦</span>
        </h1>

        <p className="mt-2 text-sm text-white/60">
          Consultez et gérez les tirages réalisés sur la plateforme.
        </p>
      </header>

      {message && (
        <p className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 px-6 py-4 text-sm text-white/80">
          {message}
        </p>
      )}

      <AdminResultsTable
        results={results}
        loading={loading}
        onDelete={handleDelete}
      />
    </section>
  );
}

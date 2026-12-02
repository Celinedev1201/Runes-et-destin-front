import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";

import MemberResultsTable from "../../components/tables/MemberResultsTable";
import {
  deleteMemberResult,
  getMemberResults,
} from "../../services/MemberResultService";

export default function DashboardMembre() {
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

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
    let active = true;
    getMemberResults().then((response) => {
      if (!active) return;
      if (response.success) {
        setResults(response.results);
      } else {
        setMessage(response.message || "Impossible de charger vos tirages.");
      }
      setLoading(false);
    });
    return () => { active = false; };
  }, []);

  return (
    <div className="min-w-0">
      <Helmet>
        <title>Dashboard - Runes et Destin</title>
        <meta
          name="description"
          content="Accédez à votre dashboard pour gérer vos tirages et consulter votre historique."
        />
      </Helmet>
      <div className="mb-8 min-w-0">
        <h1 className="wrap-break-word font-serif text-3xl leading-tight text-white md:text-4xl">
          Bienvenue, Membre <span className="text-[#EFBB6F]">✦</span>
        </h1>

        <p className="mt-2 text-sm text-white/70">
          Voici un aperçu de votre activité.
        </p>
      </div>

      <section className="min-w-0 overflow-hidden rounded-2xl border border-[#EFBB6F]/20 bg-[#070F24]/70 p-4 md:p-6">
        <div className="mb-6 min-w-0">
          <h2 className="wrap-break-word font-serif text-3xl leading-tight text-[#EFBB6F] md:text-2xl">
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
    </div>
  );
}

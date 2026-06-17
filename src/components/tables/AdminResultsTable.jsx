import AdminButtonBlue from "../buttons/AdminButtonBlue";
import AdminButtonGold from "../buttons/AdminButtonGold";
import { downloadAdminResultPdf } from "../../services/AdminResultService";

export default function AdminResultsTable({ results, loading, onDelete }) {
  function formatDate(date) {
    if (!date) {
      return "Date inconnue";
    }

    return new Date(date).toLocaleDateString("fr-FR");
  }

  if (loading) {
    return <p className="text-sm text-white/60">Chargement des tirages...</p>;
  }

  if (results.length === 0) {
    return <p className="text-sm text-white/60">Aucun tirage trouvé.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-[#EFBB6F]/20 bg-[#070F24]/80">
      <table className="w-full min-w-250 border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-[#EFBB6F]/20 text-[#EFBB6F]">
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Membre</th>
            <th className="px-4 py-3 font-medium">Tirage</th>
            <th className="px-4 py-3 font-medium">Domaine</th>
            <th className="px-4 py-3 font-medium">Type</th>
            <th className="px-4 py-3 font-medium">Question</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>

        <tbody>
          {results.map((result) => (
            <tr
              key={result.id}
              className="border-b border-white/10 text-white/80"
            >
              <td className="px-4 py-4">{formatDate(result.created_at)}</td>

              <td className="px-4 py-4">
                {result.user_firstname || "Anonyme"}
              </td>

              <td className="px-4 py-4">{result.draw_name}</td>

              <td className="px-4 py-4 capitalize">{result.category_name}</td>

              <td className="px-4 py-4 capitalize">{result.type}</td>

              <td className="px-4 py-4">
                {result.question || "Sans question"}
              </td>

              <td className="px-4 py-4">
                <div className="flex justify-end gap-3">
                  <AdminButtonGold
                    text="PDF"
                    onClick={() => downloadAdminResultPdf(result.id)}
                    className="px-4! py-2!"
                  />

                  <AdminButtonBlue
                    text="Supprimer"
                    onClick={() => onDelete(result.id)}
                    className="px-4! py-2!"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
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
    <>
      <div className="space-y-4 md:hidden">
        {results.map((result) => (
          <article
            key={result.id}
            className="rounded-2xl border border-[#EFBB6F]/20 bg-[#070F24]/80 p-4"
          >
            <p className="text-sm text-[#EFBB6F]">
              {formatDate(result.created_at)}
            </p>

            <h3 className="mt-2 text-lg font-medium text-white">
              {result.draw_name}
            </h3>

            <p className="mt-2 text-sm text-white/70">
              Membre :{" "}
              <span className="text-white">
                {result.user_firstname || "Anonyme"}
              </span>
            </p>

            <p className="mt-2 text-sm text-white/70">
              Domaine :{" "}
              <span className="capitalize text-white">
                {result.category_name}
              </span>
            </p>

            <p className="mt-2 text-sm text-white/70">
              Type :{" "}
              <span className="capitalize text-white">{result.type}</span>
            </p>

            <p className="mt-2 text-sm text-white/70">
              Question : {result.question || "Sans question"}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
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
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-2xl border border-[#EFBB6F]/20 bg-[#070F24]/80 md:block">
        <table className="w-full border-collapse text-left text-sm">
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
    </>
  );
}

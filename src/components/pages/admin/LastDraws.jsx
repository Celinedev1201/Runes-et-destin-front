import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import AdminButtonBlue from "../../buttons/AdminButtonBlue";
import { getAdminResults } from "../../../services/AdminResultService";

export default function LastDraws() {
  const [draws, setDraws] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    getAdminResults().then((response) => {
      if (active && response.success) {
        setDraws(response.results.slice(0, 5));
      }
    });
    return () => { active = false; };
  }, []);

  function formatDate(date) {
    if (!date) {
      return "Date inconnue";
    }

    return new Date(date).toLocaleDateString("fr-FR");
  }

  return (
    <section className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-5 shadow-xl">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-serif text-2xl text-[#EFBB6F]">Derniers tirages</h2>

        <AdminButtonBlue
          text="Voir tous"
          onClick={() => navigate("/admin/tirages")}
          className="px-4! py-2! text-xs!"
        />
      </div>

      {draws.length === 0 ? (
        <div className="flex min-h-62.5 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 text-center">
          <span className="text-5xl">ᚱ</span>

          <p className="mt-4 text-lg font-semibold text-white">
            Aucun tirage effectué
          </p>

          <p className="mt-2 max-w-sm text-sm text-white/50">
            Les derniers tirages apparaîtront ici lorsque les utilisateurs
            commenceront à consulter les runes.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase text-white/50">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Utilisateur</th>
                <th className="px-4 py-3">Tirage</th>
              </tr>
            </thead>

            <tbody>
              {draws.map((draw) => (
                <tr key={draw.id} className="border-t border-white/10">
                  <td className="px-4 py-3 text-white/70">
                    {formatDate(draw.created_at)}
                  </td>

                  <td className="px-4 py-3">
                    {draw.user_firstname || "Anonyme"}
                  </td>

                  <td className="px-4 py-3 text-white/70">{draw.draw_name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

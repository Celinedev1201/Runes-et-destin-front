import { useEffect, useState } from "react";
import { deleteRune, getRunes } from "../../services/RuneService";
import AdminButtonGold from "../buttons/AdminButtonGold";
import AdminButtonBlue from "../buttons/AdminButtonBlue";

export default function RunesTable({ onEdit, refreshTable }) {
  const [runes, setRunes] = useState([]);
  const [message, setMessage] = useState("");

  async function loadRunes() {
    const response = await getRunes();

    if (response.success) {
      setRunes(response.runes);
    }
  }

  useEffect(() => {
    let active = true;
    getRunes().then((response) => {
      if (active && response.success) setRunes(response.runes);
    });
    return () => { active = false; };
  }, [refreshTable]);

  async function handleDelete(id) {
    const confirmed = window.confirm("Voulez-vous supprimer cette rune ?");

    if (!confirmed) {
      return;
    }

    const response = await deleteRune(id);

    setMessage(response.message);

    if (response.success) {
      loadRunes();
    }
  }

  function formatEtat(etat) {
    return etat === "renversee" ? "Renversée" : "Droite";
  }

  return (
    <section className="mt-8 min-w-0 rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-4 shadow-xl md:p-6">
      <h2 className="mb-6 wrap-break-word font-serif text-2xl text-[#EFBB6F]">
        Liste des runes
      </h2>

      {message && <p className="mb-4 text-sm text-[#EFBB6F]">{message}</p>}

      {runes.length === 0 && (
        <p className="mt-4 text-white/50">Aucune rune enregistrée.</p>
      )}

      <div className="space-y-4 md:hidden">
        {runes.map((rune) => (
          <article
            key={rune.id}
            className="rounded-2xl border border-[#EFBB6F]/20 bg-[#070F24]/80 p-4"
          >
            <div className="mb-3 flex items-center gap-4">
              <span
                className={`inline-block text-4xl ${
                  rune.etat === "renversee" ? "rotate-180" : ""
                }`}
              >
                {rune.symbole}
              </span>

              <div>
                <h3 className="text-lg font-medium text-white">{rune.nom}</h3>

                <p className="text-sm text-white/60">{rune.aettir}</p>
              </div>
            </div>

            <p className="mb-4 text-sm text-white/70">
              État : <span className="text-white">{formatEtat(rune.etat)}</span>
            </p>

            <div className="flex flex-wrap gap-3">
              <AdminButtonGold
                text="Modifier"
                onClick={() => onEdit(rune.id)}
              />

              <AdminButtonBlue
                text="Supprimer"
                onClick={() => handleDelete(rune.id)}
              />
            </div>
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
          <thead className="border-b border-white/10 text-white/60">
            <tr>
              <th className="px-4 py-3">Symbole</th>
              <th className="px-4 py-3">Nom</th>
              <th className="px-4 py-3">Aettir</th>
              <th className="px-4 py-3">État</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {runes.map((rune) => (
              <tr key={rune.id} className="border-b border-white/5">
                <td className="px-4 py-4 text-2xl">
                  <span
                    className={`inline-block ${
                      rune.etat === "renversee" ? "rotate-180" : ""
                    }`}
                  >
                    {rune.symbole}
                  </span>
                </td>

                <td className="px-4 py-4">{rune.nom}</td>

                <td className="px-4 py-4">{rune.aettir}</td>

                <td className="px-4 py-4">{formatEtat(rune.etat)}</td>

                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-3">
                    <AdminButtonGold
                      text="Modifier"
                      onClick={() => onEdit(rune.id)}
                    />

                    <AdminButtonBlue
                      text="Supprimer"
                      onClick={() => handleDelete(rune.id)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

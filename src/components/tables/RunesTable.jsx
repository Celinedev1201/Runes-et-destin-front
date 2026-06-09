import { useEffect, useState } from "react";
import { deleteRune, getRunes } from "../../services/RuneService";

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
    loadRunes();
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

  return (
    <section className="mt-8 rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-6 shadow-xl">
      <h2 className="mb-6 font-serif text-2xl text-[#EFBB6F]">
        Liste des runes
      </h2>

      {message && <p className="mb-4 text-sm text-[#EFBB6F]">{message}</p>}

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-white/10 text-white/60">
            <tr>
              <th className="px-4 py-3">Symbole</th>
              <th className="px-4 py-3">Nom</th>
              <th className="px-4 py-3">Aettir</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {runes.map((rune) => (
              <tr key={rune.id} className="border-b border-white/5">
                <td className="px-4 py-4 text-2xl">{rune.symbole}</td>

                <td className="px-4 py-4">{rune.nom}</td>

                <td className="px-4 py-4">{rune.aettir}</td>

                <td className="px-4 py-4">
                  <div className="flex gap-3">
                    <button
                      onClick={() => onEdit(rune.id)}
                      className="rounded-lg border border-[#EFBB6F] px-4 py-2 text-sm text-[#EFBB6F]"
                    >
                      Modifier
                    </button>

                    <button
                      onClick={() => handleDelete(rune.id)}
                      className="rounded-lg border border-red-500 px-4 py-2 text-sm text-red-500"
                    >
                      Supprimer
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {runes.length === 0 && (
          <p className="mt-4 text-white/50">Aucune rune enregistrée.</p>
        )}
      </div>
    </section>
  );
}

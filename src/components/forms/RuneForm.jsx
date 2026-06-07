import { useState } from "react";
import RuneInfos from "../pages/admin/RuneInfos";
import RuneInterpretations from "../pages/admin/RuneInterpretations";
import RunePreview from "../pages/admin/RunePreview";
import { createRune } from "../../services/RuneService";

const categories = [
  "generale",
  "amour",
  "travail",
  "finances",
  "sante",
  "spiritualite",
];

export default function RuneForm() {
  const [page, setPage] = useState(1);
  const [message, setMessage] = useState("");

  const [rune, setRune] = useState({
    nom: "",
    symbole: "",
    aettir: "",
    etat: "droite",
    description_courte: "",
    description_generale: "",
  });

  const [interpretations, setInterpretations] = useState({});

  const totalPages = categories.length + 2;
  const currentCategory = categories[page - 2];

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    const dataToSend = {
      rune,
      interpretations,
    };

    try {
      const response = await createRune(dataToSend);

      if (!response.success) {
        setMessage(response.message);
        return;
      }

      setMessage("Rune enregistrée avec succès.");
      console.log(response);
    } catch (error) {
      console.error(error);
      setMessage("Erreur lors de l'enregistrement.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-6 shadow-xl"
    >
      <p className="mb-6 text-sm text-white/50">
        Étape {page} / {totalPages}
      </p>

      {message && (
        <p className="mb-6 rounded-lg border border-[#EFBB6F]/30 bg-[#0B1633] px-4 py-3 text-sm text-[#EFBB6F]">
          {message}
        </p>
      )}

      {page === 1 && <RuneInfos rune={rune} setRune={setRune} />}

      {page > 1 && page < totalPages && (
        <RuneInterpretations
          etat={rune.etat}
          category={currentCategory}
          interpretations={interpretations}
          setInterpretations={setInterpretations}
        />
      )}

      {page === totalPages && (
        <RunePreview rune={rune} interpretations={interpretations} />
      )}

      <div className="mt-8 flex justify-between">
        {page > 1 ? (
          <button
            type="button"
            onClick={() => setPage(page - 1)}
            className="rounded-lg border border-[#EFBB6F] px-5 py-2 text-[#EFBB6F]"
          >
            Retour
          </button>
        ) : (
          <div />
        )}

        {page < totalPages ? (
          <button
            type="button"
            onClick={() => setPage(page + 1)}
            className="rounded-lg bg-[#EFBB6F] px-5 py-2 font-semibold text-[#070F24]"
          >
            Suivant
          </button>
        ) : (
          <button
            type="submit"
            className="rounded-lg bg-[#EFBB6F] px-5 py-2 font-semibold text-[#070F24]"
          >
            Enregistrer
          </button>
        )}
      </div>
    </form>
  );
}

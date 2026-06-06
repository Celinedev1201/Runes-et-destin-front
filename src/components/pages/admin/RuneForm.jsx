import { useState } from "react";
import RuneInfos from "./RuneInfos";
import RuneInterpretations from "./RuneInterpretations";
import RunePreview from "./RunePreview";

const categories = ["amour", "travail", "finances", "sante", "spiritualite"];

export default function RuneForm() {
  const [page, setPage] = useState(1);

  const [rune, setRune] = useState({
    nom: "",
    symbole: "",
    aettir: "",
    etat: "droite",
    description_courte: "",
    description_generale: "",
  });

  const [interpretations, setInterpretations] = useState({});

  const currentCategory = categories[page - 2];

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log({
      rune,
      interpretations,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-6 shadow-xl"
    >
      <p className="mb-6 text-sm text-white/50">Étape {page} / 7</p>

      {page === 1 && <RuneInfos rune={rune} setRune={setRune} />}

      {page >= 2 && page <= 6 && (
        <RuneInterpretations
          etat={rune.etat}
          category={currentCategory}
          interpretations={interpretations}
          setInterpretations={setInterpretations}
        />
      )}

      {page === 7 && (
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

        {page < 7 ? (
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

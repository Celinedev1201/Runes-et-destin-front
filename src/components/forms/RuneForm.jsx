import { useEffect, useState } from "react";
import RuneInfos from "../pages/admin/RuneInfos";
import RuneInterpretations from "../pages/admin/RuneInterpretations";
import RunePreview from "../pages/admin/RunePreview";
import { createRune, updateRune } from "../../services/RuneService";

const categories = [
  "generale",
  "amour",
  "travail",
  "finances",
  "sante",
  "spiritualite",
];

const emptyRune = {
  nom: "",
  symbole: "",
  aettir: "",
  etat: "droite",
  description_courte: "",
  description_generale: "",
};

export default function RuneForm({ runeToEdit, onSuccess, onCancel }) {
  const [page, setPage] = useState(1);
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [rune, setRune] = useState(emptyRune);
  const [interpretations, setInterpretations] = useState({});

  const totalPages = categories.length + 2;
  const currentCategory = categories[page - 2];
  const isEditing = Boolean(runeToEdit);

  useEffect(() => {
    if (!runeToEdit) {
      setRune(emptyRune);
      setInterpretations({});
      setPage(1);
      return;
    }

    setRune({
      nom: runeToEdit.nom || "",
      symbole: runeToEdit.symbole || "",
      aettir: runeToEdit.aettir || "",
      etat: "droite",
      description_courte: runeToEdit.description_courte || "",
      description_generale: runeToEdit.description_generale || "",
    });

    setInterpretations(runeToEdit.interpretations || {});
    setPage(1);
  }, [runeToEdit]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setIsSaving(true);

    const dataToSend = { rune, interpretations };

    try {
      const response = isEditing
        ? await updateRune(runeToEdit.id, dataToSend)
        : await createRune(dataToSend);

      if (!response.success) {
        setMessage(response.message);
        setIsSaving(false);
        return;
      }

      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error(error);
      setMessage("Erreur lors de l'enregistrement.");
      setIsSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-6 shadow-xl"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-sm text-white/50">
          Étape {page} / {totalPages}
        </p>

        <p className="text-sm text-[#EFBB6F]">
          {isEditing ? "Modification" : "Création"}
        </p>
      </div>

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

      <div className="mt-8 flex justify-between gap-4">
        <div className="flex gap-3">
          {page > 1 && (
            <button
              type="button"
              disabled={isSaving}
              onClick={() => setPage(page - 1)}
              className="rounded-lg border border-[#EFBB6F] px-5 py-2 text-[#EFBB6F] disabled:opacity-50"
            >
              Retour
            </button>
          )}

          <button
            type="button"
            disabled={isSaving}
            onClick={onCancel}
            className="rounded-lg border border-white/30 px-5 py-2 text-white/70 disabled:opacity-50"
          >
            Annuler
          </button>
        </div>

        {page < totalPages ? (
          <button
            type="button"
            disabled={isSaving}
            onClick={() => setPage(page + 1)}
            className="rounded-lg bg-[#EFBB6F] px-5 py-2 font-semibold text-[#070F24] disabled:opacity-50"
          >
            Suivant
          </button>
        ) : (
          <button
            type="submit"
            disabled={isSaving}
            className="rounded-lg bg-[#EFBB6F] px-5 py-2 font-semibold text-[#070F24] disabled:opacity-50"
          >
            {isSaving
              ? "Enregistrement..."
              : isEditing
                ? "Modifier"
                : "Enregistrer"}
          </button>
        )}
      </div>
    </form>
  );
}

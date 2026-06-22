import { useState } from "react";

import ButtonGold from "../../components/buttons/ButtonGold";
import { requestAccountDeletion } from "../../services/AuthService";

export default function DeleteAccountPage() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleDeleteRequest() {
    setMessage("");
    setError("");
    setLoading(true);

    const response = await requestAccountDeletion();

    if (!response.success) {
      setError(
        response.message || "Impossible d'envoyer l'email de confirmation.",
      );

      setLoading(false);
      return;
    }

    setMessage(
      response.message ||
        "Un email de confirmation de suppression vous a été envoyé.",
    );

    setLoading(false);
  }

  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-[#EFBB6F]/20 bg-[#070F24]/70 p-6 shadow-xl">
      <h1 className="mb-6 font-serif text-3xl text-[#EFBB6F]">
        Supprimer mon compte
      </h1>

      <div className="space-y-4 text-sm leading-7 text-white/75">
        <p>
          Cette action est définitive. Une fois la suppression confirmée par
          email, votre compte sera supprimé.
        </p>

        <p>
          Tous vos tirages enregistrés seront également supprimés. Cette action
          ne pourra pas être annulée.
        </p>

        <p>
          Pour continuer, cliquez sur le bouton ci-dessous. Un email de
          confirmation vous sera envoyé.
        </p>
      </div>

      {message && (
        <div className="mt-6 rounded-2xl border border-[#EFBB6F]/20 bg-black/20 px-5 py-4">
          <p className="text-sm text-[#EFBB6F]">✦ {message}</p>
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-2xl border border-red-700/30 bg-red-950/20 px-5 py-4">
          <p className="text-sm text-red-300">✦ {error}</p>
        </div>
      )}

      {!message && (
        <div className="mt-8">
          <ButtonGold
            text={
              loading ? "Envoi en cours..." : "Envoyer l'email de confirmation"
            }
            onClick={handleDeleteRequest}
            disabled={loading}
          />
        </div>
      )}
    </section>
  );
}

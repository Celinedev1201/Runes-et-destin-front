import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";

import API_URL from "../../config/api";
import ButtonGold from "../../components/buttons/ButtonGold";
import { logout } from "../../services/AuthService";

export default function ConfirmDeleteAccount() {
  const { token } = useParams();
  const navigate = useNavigate();
  const hasRun = useRef(false);

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("Suppression du compte en cours...");

  useEffect(() => {
    if (hasRun.current) {
      return;
    }

    hasRun.current = true;

    async function confirmDeletion() {
      try {
        const response = await fetch(
          `${API_URL}/api/member/account/delete-confirm/${token}`,
        );

        const data = await response.json();

        setSuccess(data.success);
        setMessage(data.message || "Traitement terminé.");

        if (data.success) {
          logout();
        }
      } catch {
        setSuccess(false);
        setMessage("Impossible de joindre le serveur.");
      } finally {
        setLoading(false);
      }
    }

    confirmDeletion();
  }, [token]);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10 text-white">
      <section className="w-full max-w-xl rounded-2xl border border-[#EFBB6F]/20 bg-[#070F24]/80 p-8 text-center shadow-xl">
        <h1 className="mb-8 font-cormorant text-4xl uppercase text-[#EFBB6F]">
          Suppression du compte
        </h1>

        {loading ? (
          <p className="text-white/80">Traitement en cours...</p>
        ) : (
          <>
            <p
              className={`mb-8 text-lg ${
                success ? "text-green-400" : "text-red-400"
              }`}
            >
              {message}
            </p>

            <ButtonGold
              text="Retour à l'accueil"
              onClick={() => navigate("/")}
            />
          </>
        )}
      </section>
    </main>
  );
}

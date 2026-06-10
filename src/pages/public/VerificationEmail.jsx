import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";

const API_URL = import.meta.env.VITE_API_URL;

export default function VerificationEmail() {
  const { token } = useParams();

  const hasVerified = useRef(false);

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (hasVerified.current) {
      return;
    }

    hasVerified.current = true;

    async function verifyEmail() {
      try {
        const response = await fetch(`${API_URL}/api/verify-email/${token}`);

        const data = await response.json();

        setSuccess(data.success);
        setMessage(data.message);
      } catch (error) {
        console.error(error);

        setSuccess(false);
        setMessage(
          "Une erreur est survenue lors de la vérification de votre adresse email.",
        );
      } finally {
        setLoading(false);
      }
    }

    verifyEmail();
  }, [token]);

  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#070F24] px-6">
        <div className="w-full max-w-xl rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-8 text-center shadow-xl">
          <h1 className="font-serif text-4xl text-[#EFBB6F]">
            Vérification...
          </h1>

          <p className="mt-6 text-white/80">
            Vérification de votre adresse email en cours.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#070F24] px-6">
      <div className="w-full max-w-xl rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-8 text-center shadow-xl">
        <h1 className="font-serif text-4xl text-[#EFBB6F]">
          {success ? "Email vérifié" : "Vérification impossible"}
        </h1>

        <p className="mt-6 text-white/80">{message}</p>

        <Link
          to="/connexion"
          className="
            mt-8 inline-flex items-center justify-center
            rounded-[15px]
            border border-[#CF9752]
            bg-[linear-gradient(to_right,#FBCC8D,#D2A167)]
            px-6 py-2
            font-medium
            text-[#070F24]
            transition-all duration-200
            hover:bg-[linear-gradient(to_right,#FFFFFF,#F6F0E8)]
            active:bg-[linear-gradient(to_right,#FFF4E4,#FBCC8D)]
          "
        >
          Aller à la connexion
        </Link>
      </div>
    </section>
  );
}

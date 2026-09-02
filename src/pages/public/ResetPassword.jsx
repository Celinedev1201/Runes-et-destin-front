import { useState } from "react";
import { useParams } from "react-router";
import { resetPassword } from "../../services/PasswordResetService";
import { Helmet } from "react-helmet-async";
import fondConnexion from "../../assets/optimized/fond_connexion-1600w.jpg";
import ResponsiveBackgroundImage from "../../components/deco/ResponsiveBackgroundImage";
import { getPasswordValidationError } from "../../services/PasswordValidationService";

export default function ResetPassword() {
  const { token } = useParams();

  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    const response = await resetPassword(token, password, passwordConfirmation);

    setMessage(response.message);

    setLoading(false);
  }

  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden">
      <Helmet>
        <title>Réinitialisation du mot de passe - Runes et Destin</title>
        <meta
          name="description"
          content="Réinitialisez votre mot de passe Runes et Destin en choisissant un nouveau mot de passe pour sécuriser votre compte."
        />
      </Helmet>
      <div className="absolute inset-0">
        <ResponsiveBackgroundImage
          mobileSrc="/assets/fond_connexion-900w.jpg"
          desktopSrc={fondConnexion}
          alt="Réinitialisation du mot de passe"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="relative z-10 flex min-h-[calc(100vh-80px)] items-center justify-center px-6 py-12">
        <div className="w-full max-w-md rounded-lg border border-[#EFBB6F]/70 bg-[#070F24]/70 px-6 py-8 text-[#F2C76F] shadow-2xl backdrop-blur-sm">
          <h1 className="mb-6 text-center font-cormorant uppercase tracking-wide">
            Nouveau mot de passe
          </h1>

          <p className="mb-6 text-center text-white/80">
            Choisissez un nouveau mot de passe pour sécuriser votre compte.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-4 pb-2">
              <label className="mb-3 block uppercase text-[#EFBB6F]">
                Nouveau mot de passe
              </label>

              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Nouveau mot de passe"
                className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
                required
              />
            </div>

            <div className="mb-4 pb-2">
              <label className="mb-3 block uppercase text-[#EFBB6F]">
                Confirmation
              </label>

              <input
                type="password"
                value={passwordConfirmation}
                onChange={(event) =>
                  setPasswordConfirmation(event.target.value)
                }
                placeholder="Confirmez le mot de passe"
                className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-xl bg-[#EFBB6F] px-6 py-3 font-semibold text-[#070F24] transition hover:bg-[#CF9752] disabled:opacity-50"
            >
              {loading ? "Modification..." : "Modifier le mot de passe"}
            </button>
          </form>

          {message && (
            <p className="mt-6 text-center text-sm text-white">{message}</p>
          )}
        </div>
      </div>
    </section>
  );
}

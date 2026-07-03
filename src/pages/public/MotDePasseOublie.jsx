import { useState } from "react";
import { forgotPassword } from "../../services/PasswordResetService";
import { Helmet } from "react-helmet-async";
import fondConnexion from "../../assets/optimized/fond_connexion-1600w.jpg";
import ResponsiveBackgroundImage from "../../components/deco/ResponsiveBackgroundImage";

export default function MotDePasseOublie() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    const response = await forgotPassword(email);

    setMessage(response.message);
    setLoading(false);
  }

  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden">
      <Helmet>
        <title>Mot de passe oublié - Runes et Destin</title>
        <meta
          name="description"
          content="Réinitialisez votre mot de passe Runes et Destin en entrant votre adresse email pour recevoir un lien de réinitialisation."
        />
      </Helmet>
      <div className="absolute inset-0">
        <ResponsiveBackgroundImage
          mobileSrc="/assets/fond_connexion-900w.jpg"
          desktopSrc={fondConnexion}
          alt="Mot de passe oublié"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="relative z-10 flex min-h-[calc(100vh-80px)] items-center justify-center px-6 py-12">
        <div className="w-full max-w-md rounded-lg border border-[#EFBB6F]/70 bg-[#070F24]/70 px-6 py-8 text-[#F2C76F] shadow-2xl backdrop-blur-sm">
          <h1 className="mb-6 text-center font-cormorant text-4xl uppercase tracking-wide text-[#EFBB6F]">
            Mot de passe oublié
          </h1>

          <p className="mb-8 text-center text-white/80">
            Entrez votre adresse email pour recevoir un lien de
            réinitialisation.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-3 block uppercase text-[#EFBB6F]">
                Adresse email
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Votre email"
                required
                className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#EFBB6F] px-6 py-3 font-semibold text-[#070F24] transition hover:bg-[#CF9752] disabled:opacity-50"
            >
              {loading ? "Envoi..." : "Envoyer le lien"}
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

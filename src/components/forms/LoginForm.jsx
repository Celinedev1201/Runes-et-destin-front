import { useNavigate } from "react-router";
import ButtonGold from "../buttons/ButtonGold";
import ButtonBlue from "../buttons/ButtonBlue";

export default function LoginForm({ login }) {
  const navigate = useNavigate();

  return (
    <form
      onSubmit={login.handleSubmit}
      className="w-full max-w-md rounded-lg border border-[#EFBB6F]/70 bg-[#070F24]/70 px-6 py-8 text-[#F2C76F] shadow-2xl backdrop-blur-sm"
    >
      <h2 className="mb-6 text-center font-cormorant uppercase tracking-wide">
        Se connecter
      </h2>

      <p className="mb-6 text-center text-white/80">
        Bienvenue parmi les initiés
        <br />
        Connectez-vous pour accéder à votre espace sacré
      </p>

      <div className="mb-4 pb-2">
        <label className="mb-3 block uppercase text-[#EFBB6F]">Email</label>
        <input
          type="email"
          value={login.email}
          onChange={(event) => login.setEmail(event.target.value)}
          placeholder="Votre email"
          className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
        />
      </div>

      <div className="mb-4 pb-2">
        <label className="mb-2 block uppercase text-[#EFBB6F]">
          Mot de passe
        </label>
        <input
          type="password"
          value={login.password}
          onChange={(event) => login.setPassword(event.target.value)}
          placeholder="Votre mot de passe"
          className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
        />
      </div>

      {login.message && (
        <p className="mb-4 text-center text-green-400">{login.message}</p>
      )}

      {login.error && (
        <p className="mb-4 text-center text-red-400">{login.error}</p>
      )}

      <div className="mb-5 pb-2 text-left">
        <button
          type="button"
          onClick={() => navigate("/mot-de-passe-oublie")}
          className="text-[#EFBB6F] underline hover:text-[#F2C76F]"
        >
          Mot de passe oublié ?
        </button>
      </div>

      <div className="mt-6 flex flex-col items-center justify-center gap-4 pb-3 sm:flex-row">
        <ButtonGold type="submit" text="Me connecter" />
        <ButtonBlue
          text="Créer un compte"
          onClick={() => navigate("/inscription")}
        />
      </div>
    </form>
  );
}

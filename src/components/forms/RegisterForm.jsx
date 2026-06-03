import { useNavigate } from "react-router";
import ButtonGold from "../buttons/ButtonGold";
import ButtonBlue from "../buttons/ButtonBlue";
import useRegister from "../../hooks/UseRegister";

export default function RegisterForm() {
  const navigate = useNavigate();
  const {
    firstname,
    email,
    password,
    confirmPassword,
    message,
    error,
    setFirstname,
    setEmail,
    setPassword,
    setConfirmPassword,
    handleSubmit,
  } = useRegister();

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-lg rounded-lg border border-[#EFBB6F]/70 bg-[#070F24]/70 px-6 py-8 text-[#F2C76F] shadow-2xl backdrop-blur-sm"
    >
      <h2 className="mb-2 text-center font-cormorant text-3xl uppercase tracking-wide">
        Créer un compte
      </h2>

      <p className="mb-4 text-center text-white/80">
        Rejoignez l’univers des runes d’Esothéos <br />
        et commencez votre aventure
      </p>

      {message && (
        <div className="mb-4 rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-center text-green-400">
          {message}
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-center text-red-400">
          {error}
        </div>
      )}

      <div className="mb-2 pb-2">
        <label className="mb-3 block uppercase text-[#EFBB6F]">Prénom</label>
        <input
          type="text"
          value={firstname}
          onChange={(event) => setFirstname(event.target.value)}
          placeholder="Votre prénom"
          className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
        />
      </div>

      <div className="mb-2 pb-2">
        <label className="mb-3 block uppercase text-[#EFBB6F]">Email</label>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Votre email"
          className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
        />
      </div>

      <div className="mb-2 pb-2">
        <label className="mb-2 block uppercase text-[#EFBB6F]">
          Mot de passe
        </label>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Votre mot de passe"
          className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
        />
      </div>

      <div className="mb-2 pb-2">
        <label className="mb-2 block uppercase text-[#EFBB6F]">
          Confirmer le mot de passe
        </label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Confirmez votre mot de passe"
          className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
        />
      </div>

      <div className="mt-6 flex flex-col items-center justify-center gap-4 pb-3 sm:flex-row">
        <ButtonGold text="Créer mon compte" type="submit" />
        <ButtonBlue
          text="J'ai déjà un compte"
          onClick={() => navigate("/connexion")}
        />
      </div>
    </form>
  );
}

import ButtonGold from "../buttons/ButtonGold";
import useChangePassword from "../../hooks/useChangePassword";

export default function ChangePasswordForm() {
  const password = useChangePassword();

  return (
    <form
      onSubmit={password.handleSubmit}
      className="w-full max-w-md rounded-lg border border-[#EFBB6F]/70 bg-[#070F24]/70 px-6 py-8 text-[#F2C76F] shadow-2xl backdrop-blur-sm"
    >
      <h2 className="mb-6 text-center font-cormorant uppercase tracking-wide">
        Modifier mon mot de passe
      </h2>

      <p className="mb-6 text-center text-white/80">
        Choisissez un nouveau mot de passe sécurisé
      </p>

      <div className="mb-4 pb-2">
        <label className="mb-3 block uppercase text-[#EFBB6F]">
          Mot de passe actuel
        </label>

        <input
          type="password"
          value={password.currentPassword}
          onChange={(event) => password.setCurrentPassword(event.target.value)}
          placeholder="Mot de passe actuel"
          className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
        />
      </div>

      <div className="mb-4 pb-2">
        <label className="mb-3 block uppercase text-[#EFBB6F]">
          Nouveau mot de passe
        </label>

        <input
          type="password"
          value={password.newPassword}
          onChange={(event) => password.setNewPassword(event.target.value)}
          placeholder="Nouveau mot de passe"
          className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
        />
      </div>

      <div className="mb-4 pb-2">
        <label className="mb-3 block uppercase text-[#EFBB6F]">
          Confirmation
        </label>

        <input
          type="password"
          value={password.confirmPassword}
          onChange={(event) => password.setConfirmPassword(event.target.value)}
          placeholder="Confirmez le mot de passe"
          className="w-full rounded-md border border-white/20 bg-white px-3 py-2 text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
        />
      </div>

      {password.message && (
        <p className="mb-4 text-center text-green-400">{password.message}</p>
      )}

      {password.error && (
        <p className="mb-4 text-center text-red-400">{password.error}</p>
      )}

      <div className="mt-6 flex justify-center">
        <ButtonGold type="submit" text="Modifier le mot de passe" />
      </div>
    </form>
  );
}

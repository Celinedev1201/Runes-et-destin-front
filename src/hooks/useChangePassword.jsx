import { useState } from "react";

import { changePassword } from "../services/AuthService";
import { getPasswordValidationError } from "../services/PasswordValidationService";

export default function useChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!currentPassword) {
      setError("Le mot de passe actuel est obligatoire.");
      return;
    }

    if (!newPassword) {
      setError("Le nouveau mot de passe est obligatoire.");
      return;
    }

    const passwordError = getPasswordValidationError(newPassword);

    if (passwordError) {
      setError(passwordError);
      return;
    }

    if (!confirmPassword) {
      setError("La confirmation du mot de passe est obligatoire.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    if (newPassword === currentPassword) {
      setError(
        "Le nouveau mot de passe doit être différent du mot de passe actuel.",
      );
      return;
    }

    const data = await changePassword({
      currentPassword,
      newPassword,
      confirmPassword,
    });

    if (!data.success) {
      setError(
        data.message || "Erreur lors de la modification du mot de passe.",
      );
      return;
    }

    setMessage(data.message || "Votre mot de passe a été modifié avec succès.");

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  return {
    currentPassword,
    newPassword,
    confirmPassword,
    message,
    error,
    setCurrentPassword,
    setNewPassword,
    setConfirmPassword,
    handleSubmit,
  };
}

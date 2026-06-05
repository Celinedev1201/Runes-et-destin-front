import { useState } from "react";
import { useNavigate } from "react-router";

import { loginUser, saveAuth } from "../services/AuthService";

export default function useLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setError("L'email est obligatoire.");
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      setError("L'email n'est pas valide.");
      return;
    }

    if (!password) {
      setError("Le mot de passe est obligatoire.");
      return;
    }

    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    const data = await loginUser(cleanEmail, password);

    if (!data.success) {
      setError(data.message || "Identifiants incorrects.");
      return;
    }

    if (!data.user || !data.user.role || !data.token) {
      setError("Données de connexion invalides.");
      return;
    }

    setMessage(data.message || "Connexion réussie.");
    saveAuth(data.user, data.token);

    if (data.user.role === "admin") {
      navigate("/dashboard-admin", { replace: true });
      return;
    }

    if (data.user.role === "member") {
      navigate("/dashboard-membre", { replace: true });
      return;
    }

    setError("Rôle inconnu.");
  }

  return {
    email,
    password,
    message,
    error,
    setEmail,
    setPassword,
    handleSubmit,
  };
}

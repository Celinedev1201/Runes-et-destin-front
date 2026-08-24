import { useState } from "react";
import { useNavigate } from "react-router";

import { registerUser } from "../services/RegisterService";

export default function useRegister() {
  const navigate = useNavigate();

  const [firstname, setFirstname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    const cleanFirstname = firstname.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanFirstname) {
      setError("Le prénom est obligatoire.");
      return;
    }

    if (cleanFirstname.length < 2) {
      setError("Le prénom doit contenir au moins 2 caractères.");
      return;
    }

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

    if (password.length < 12) {
      setError("Le mot de passe doit contenir au moins 12 caractères.");
      return;
    }

    if (password.length > 100) {
      setError("Le mot de passe est trop long.");
      return;
    }

    if (!/\d/.test(password)) {
  setError("Le mot de passe doit contenir au moins un chiffre.");
  return;
}

if (!/[^\p{L}\p{N}\s]/u.test(password)) {
  setError("Le mot de passe doit contenir au moins un caractère spécial.");
  return;
}

    if (!confirmPassword) {
      setError("La confirmation du mot de passe est obligatoire.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    const data = await registerUser(cleanFirstname, cleanEmail, password);

    if (!data.success) {
      setError(data.message || "Erreur lors de la création du compte.");
      return;
    }

    setMessage(
      data.message ||
        "Votre compte a été créé avec succès. Redirection vers la connexion..."
    );

    setFirstname("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

    setTimeout(() => {
      navigate("/connexion", { replace: true });
    }, 2000);
  }

  return {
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
  };
}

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

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!firstname.trim()) {
      setError("Le prénom est obligatoire.");
      return;
    }

    if (!email.trim()) {
      setError("L'email est obligatoire.");
      return;
    }

    if (!password.trim()) {
      setError("Le mot de passe est obligatoire.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    const data = await registerUser(firstname, email, password);

    if (!data.success) {
      setError(data.message);
      return;
    }

    setMessage(
      data.message ||
        "Votre compte a été créé avec succès. Redirection vers la connexion...",
    );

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

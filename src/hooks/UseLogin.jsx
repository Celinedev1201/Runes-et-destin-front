import { useState } from "react";
import { loginUser } from "../services/AuthService";

export default function useLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    const data = await loginUser(email, password);

    if (!data.success) {
      setError(data.message);
      return;
    }

    setMessage(data.message);
    console.log("Utilisateur connecté :", data.user);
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

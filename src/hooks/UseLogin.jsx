import { useState } from "react";
import { useNavigate } from "react-router";

import { loginUser, saveUser } from "../services/AuthService";

export default function useLogin() {
  const navigate = useNavigate();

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
    saveUser(data.user);

    if (data.user.role === "admin") {
      navigate("/dashboard-admin");
      return;
    }

    if (data.user.role === "member") {
      navigate("/dashboard-membre");
      return;
    }

    setError("Rôle inconnu");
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

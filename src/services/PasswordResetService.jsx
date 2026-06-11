import API_URL from "../config/api";

export async function forgotPassword(email) {
  try {
    const response = await fetch(`${API_URL}/api/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    return await response.json();
  } catch {
    return {
      success: false,
      message: "Impossible de joindre l'API.",
    };
  }
}

export async function resetPassword(token, password, passwordConfirmation) {
  try {
    const response = await fetch(`${API_URL}/api/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token,
        password,
        password_confirmation: passwordConfirmation,
      }),
    });

    return await response.json();
  } catch {
    return {
      success: false,
      message: "Impossible de joindre l'API.",
    };
  }
}

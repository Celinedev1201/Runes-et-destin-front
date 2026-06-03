import API_URL from "../config/api";

export async function registerUser(firstname, email, password) {
  try {
    const response = await fetch(`${API_URL}/api/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstname,
        email,
        password,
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

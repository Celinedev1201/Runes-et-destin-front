import API_URL from "../config/api";

export async function loginUser(email, password) {
  try {
    const response = await fetch(`${API_URL}/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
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

export function saveAuth(user, token) {
  localStorage.setItem("user", JSON.stringify(user));

  localStorage.setItem("token", token);
}

export function getUser() {
  try {
    const user = localStorage.getItem("user");

    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
}

export function getToken() {
  return localStorage.getItem("token");
}

export function isLogged() {
  return getUser() !== null && getToken() !== null;
}

export function logout() {
  localStorage.removeItem("user");
  localStorage.removeItem("token");
}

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

    const data = await response.json();

    return data;
  } catch {
    return {
      success: false,
      message: "Impossible de joindre l'API.",
    };
  }
}

export function saveUser(user) {
  localStorage.setItem(
    "user",
    JSON.stringify(user)
  );
}

export function getUser() {
  try {
    const user = localStorage.getItem("user");

    return user
      ? JSON.parse(user)
      : null;
  } catch {
    return null;
  }
}

export function isLogged() {
  return getUser() !== null;
}

export function logout() {
  localStorage.removeItem("user");
}
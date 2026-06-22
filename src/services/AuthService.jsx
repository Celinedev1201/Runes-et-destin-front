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

export async function authFetch(endpoint, options = {}) {
  const token = getToken();

  if (!token) {
    logout();

    return {
      success: false,
      message: "Token absent.",
      status: 401,
      redirect: "/connexion",
    };
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...(options.headers || {}),
      },
    });

    const data = await response.json();

    if (response.status === 401) {
      logout();

      return {
        ...data,
        success: false,
        status: 401,
        redirect: "/connexion",
      };
    }

    return {
      ...data,
      status: response.status,
    };
  } catch {
    return {
      success: false,
      message: "Impossible de joindre l'API.",
      status: 500,
    };
  }
}

export async function changePassword(passwordData) {
  return await authFetch("/api/member/password", {
    method: "PUT",
    body: JSON.stringify(passwordData),
  });
}

export async function requestAccountDeletion() {
  return await authFetch("/api/member/account/delete-request", {
    method: "POST",
  });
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

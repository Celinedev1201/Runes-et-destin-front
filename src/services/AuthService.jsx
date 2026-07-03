import API_URL from "../config/api";

const storage = sessionStorage;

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
  storage.setItem("user", JSON.stringify(user));
  storage.setItem("token", token);
}

export function getUser() {
  try {
    const user = storage.getItem("user");

    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
}

export function getToken() {
  return storage.getItem("token");
}

export function isLogged() {
  return getUser() !== null && getToken() !== null;
}

export function logout() {
  storage.removeItem("user");
  storage.removeItem("token");
}

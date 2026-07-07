import { authFetch } from "./AuthService";

const API_URL = import.meta.env.VITE_API_URL;

export async function createRune(data) {
  return await authFetch("/runes", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getRunes() {
  const response = await fetch(`${API_URL}/runes`);

  return await response.json();
}

export async function getRuneById(id) {
  const response = await fetch(`${API_URL}/runes/${id}`);

  return await response.json();
}

export async function updateRune(id, data) {
  return await authFetch(`/runes/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteRune(id) {
  return await authFetch(`/runes/${id}`, {
    method: "DELETE",
  });
}

export async function getAdminStats() {
  return await authFetch("/admin/stats");
}

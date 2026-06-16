import { authFetch } from "./AuthService";

export async function getAdminResults() {
  return authFetch("/api/admin/results");
}

export async function getAdminResult(id) {
  return authFetch(`/api/admin/results/${id}`);
}

export async function deleteAdminResult(id) {
  return authFetch(`/api/admin/results/${id}`, {
    method: "DELETE",
  });
}

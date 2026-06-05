import { authFetch } from "./AuthService";

export async function getUsers() {
  return await authFetch("/api/admin/users");
}

export async function updateUserRole(id, role) {
  return await authFetch(`/api/admin/users/${id}/role`, {
    method: "PUT",
    body: JSON.stringify({
      role,
    }),
  });
}

export async function deleteUser(id) {
  return await authFetch(`/api/admin/users/${id}`, {
    method: "DELETE",
  });
}

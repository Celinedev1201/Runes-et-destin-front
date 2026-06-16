import { authFetch } from "./AuthService";

export async function getMemberResults() {
  return authFetch("/api/member/results");
}

export async function deleteMemberResult(id) {
  return authFetch(`/api/member/results/${id}`, {
    method: "DELETE",
  });
}

import API_URL from "../config/api";
import { authFetch, getToken } from "./AuthService";

export async function getMemberResults() {
  return authFetch("/api/member/results");
}

export async function deleteMemberResult(id) {
  return authFetch(`/api/member/results/${id}`, {
    method: "DELETE",
  });
}

export async function downloadMemberResultPdf(id) {
  const token = getToken();

  const response = await fetch(`${API_URL}/api/member/results/${id}/pdf`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    return {
      success: false,
      message: "Impossible de télécharger le PDF.",
    };
  }

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `tirage-runique-${id}.pdf`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(url);

  return {
    success: true,
  };
}

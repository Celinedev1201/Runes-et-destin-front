import API_URL from "../config/api";
import { authFetch, getToken } from "./AuthService";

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

export async function downloadAdminResultPdf(id) {
  const token = getToken();

  const response = await fetch(`${API_URL}/api/admin/results/${id}/pdf`, {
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
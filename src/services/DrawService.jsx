import API_URL from "../config/api";
import { getToken } from "./AuthService";

export async function createNornesDraw(question, category) {
  const token = getToken();

  const response = await fetch(`${API_URL}/draws/nornes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
    },
    body: JSON.stringify({
      question,
      category,
    }),
  });

  return response.json();
}

export async function createOdinDraw(question, category) {
  const token = getToken();

  const response = await fetch(`${API_URL}/draws/odin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
    },
    body: JSON.stringify({
      question,
      category,
    }),
  });

  return response.json();
}

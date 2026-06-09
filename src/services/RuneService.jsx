const API_URL = import.meta.env.VITE_API_URL;

export async function createRune(data) {
  const response = await fetch(`${API_URL}/runes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return await response.json();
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
  const response = await fetch(`${API_URL}/runes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return await response.json();
}

export async function deleteRune(id) {
  const response = await fetch(`${API_URL}/runes/${id}`, {
    method: "DELETE",
  });

  return await response.json();
}

export async function getAdminStats() {
  const response = await fetch(`${API_URL}/admin/stats`);

  return await response.json();
}

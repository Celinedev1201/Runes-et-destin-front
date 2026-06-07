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

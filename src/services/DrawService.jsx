const API_URL = import.meta.env.VITE_API_URL;

export async function createNornesDraw(question, category) {
  const response = await fetch(`${API_URL}/draws/nornes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      question,
      category,
    }),
  });

  return response.json();
}

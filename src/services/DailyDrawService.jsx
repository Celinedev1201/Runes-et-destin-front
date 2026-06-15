const API_URL = import.meta.env.VITE_API_URL;

export async function getDailyDraw() {
  const response = await fetch(`${API_URL}/daily-draw`);

  return response.json();
}

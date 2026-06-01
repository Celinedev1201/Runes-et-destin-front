import { useEffect, useState } from "react";
import API_URL from "../../config/api";

export default function TestApi() {
  const [apiStatus, setApiStatus] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/status`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erreur API");
        }
        return response.json();
      })
      .then((data) => setApiStatus(data))
      .catch(() => setError("Impossible de joindre l'API"));
  }, []);

  return (
    <main className="min-h-screen bg-[#070F24] text-white flex items-center justify-center">
      <div className="rounded-2xl border border-white/20 bg-white/10 p-8">
        <h1 className="mb-4 text-3xl font-serif">Test API</h1>

        {error && <p className="text-red-300">{error}</p>}

        {!apiStatus && !error && <p>Chargement...</p>}

        {apiStatus && (
          <>
            <p>Status : {apiStatus.status}</p>
            <p>API : {apiStatus.api}</p>
          </>
        )}
      </div>
    </main>
  );
}

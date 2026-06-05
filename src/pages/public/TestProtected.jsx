import { useState } from "react";
import { useNavigate } from "react-router";
import { authFetch } from "../../services/AuthService";

export default function TestProtected() {
  const navigate = useNavigate();

  const [result, setResult] = useState("");

  async function testProtectedRoute() {
    const data = await authFetch("/api/protected-test");

    if (data.status === 401) {
      navigate("/connexion", { replace: true });
      return;
    }

    setResult(JSON.stringify(data, null, 2));
  }

  async function testAdminRoute() {
    const data = await authFetch("/api/admin-test");

    if (data.status === 401) {
      navigate("/connexion", { replace: true });
      return;
    }

    setResult(JSON.stringify(data, null, 2));
  }

  return (
    <main className="min-h-screen bg-[#070F24] p-10 text-white">
      <h1 className="mb-6 text-3xl text-[#EFBB6F]">Test routes protégées</h1>

      <div className="flex gap-4">
        <button
          type="button"
          onClick={testProtectedRoute}
          className="rounded bg-[#EFBB6F] px-4 py-2 text-[#070F24]"
        >
          Tester route protégée
        </button>

        <button
          type="button"
          onClick={testAdminRoute}
          className="rounded border border-[#EFBB6F] px-4 py-2 text-[#EFBB6F]"
        >
          Tester route admin
        </button>
      </div>

      <pre className="mt-6 rounded bg-black/40 p-4 text-sm text-green-300">
        {result}
      </pre>
    </main>
  );
}

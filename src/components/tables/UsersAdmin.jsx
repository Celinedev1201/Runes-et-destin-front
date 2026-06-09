import { useEffect, useState } from "react";
import {
  getUsers,
  updateUserRole,
  deleteUser,
} from "../../services/UserService";
import AdminButtonBlue from "../buttons/AdminButtonBlue";

export default function UsersAdmin() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadUsers() {
    const data = await getUsers();

    if (!data.success) {
      setError(data.message || "Erreur lors du chargement.");
      return;
    }

    setUsers(data.users);
  }

  async function handleRoleChange(id, role) {
    setMessage("");
    setError("");

    const data = await updateUserRole(id, role);

    if (!data.success) {
      setError(data.message || "Erreur lors de la modification du rôle.");
      return;
    }

    setMessage("Rôle mis à jour.");
    loadUsers();
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm("Supprimer cet utilisateur ?");

    if (!confirmDelete) {
      return;
    }

    setMessage("");
    setError("");

    const data = await deleteUser(id);

    if (!data.success) {
      setError(data.message || "Erreur lors de la suppression.");
      return;
    }

    setMessage("Utilisateur supprimé.");
    loadUsers();
  }

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <section className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-6 shadow-xl">
      <h2 className="mb-6 font-serif text-2xl text-[#EFBB6F]">
        Gestion des utilisateurs
      </h2>

      {message && <p className="mb-4 text-sm text-[#EFBB6F]">{message}</p>}

      {error && <p className="mb-4 text-sm text-red-400">{error}</p>}

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-white/10 text-white/60">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Prénom</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Rôle</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-white/5">
                <td className="px-4 py-4 text-white/60">{user.id}</td>

                <td className="px-4 py-4">{user.firstname}</td>

                <td className="px-4 py-4 text-white/70">{user.email}</td>

                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleRoleChange(user.id, "member")}
                      className={`rounded-[15px] border px-4 py-1 text-sm transition ${
                        user.role === "member"
                          ? "border-[#CF9752] bg-[linear-gradient(to_right,#FBCC8D,#D2A167)] text-[#070F24]"
                          : "border-[#CF9752] bg-[#070F24] text-white hover:bg-white hover:text-[#070F24]"
                      }`}
                    >
                      Member
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRoleChange(user.id, "admin")}
                      className={`rounded-[15px] border px-4 py-1 text-sm transition ${
                        user.role === "admin"
                          ? "border-[#CF9752] bg-[linear-gradient(to_right,#FBCC8D,#D2A167)] text-[#070F24]"
                          : "border-[#CF9752] bg-[#070F24] text-white hover:bg-white hover:text-[#070F24]"
                      }`}
                    >
                      Admin
                    </button>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <AdminButtonBlue
                    text="Supprimer"
                    onClick={() => handleDelete(user.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <p className="mt-4 text-white/50">Aucun utilisateur enregistré.</p>
        )}
      </div>
    </section>
  );
}

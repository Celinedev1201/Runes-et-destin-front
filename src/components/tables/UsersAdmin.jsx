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
    let active = true;
    getUsers().then((data) => {
      if (!active) return;
      if (!data.success) {
        setError(data.message || "Erreur lors du chargement.");
        return;
      }
      setUsers(data.users);
    });
    return () => { active = false; };
  }, []);

  function RoleButtons({ user }) {
    return (
      <div className="flex flex-wrap gap-2">
        {["member", "admin"].map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => handleRoleChange(user.id, role)}
            className={`rounded-[15px] border px-4 py-1 text-sm transition ${
              user.role === role
                ? "border-[#CF9752] bg-[linear-gradient(to_right,#FBCC8D,#D2A167)] text-[#070F24]"
                : "border-[#CF9752] bg-[#070F24] text-white hover:bg-white hover:text-[#070F24]"
            }`}
          >
            {role === "member" ? "Member" : "Admin"}
          </button>
        ))}
      </div>
    );
  }

  return (
    <section className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-4 shadow-xl md:p-6">
      <h2 className="mb-6 font-serif text-2xl text-[#EFBB6F]">
        Gestion des utilisateurs
      </h2>

      {message && <p className="mb-4 text-sm text-[#EFBB6F]">{message}</p>}
      {error && <p className="mb-4 text-sm text-red-400">{error}</p>}

      <div className="space-y-4 md:hidden">
        {users.map((user) => (
          <article
            key={user.id}
            className="rounded-2xl border border-[#EFBB6F]/15 bg-[#070F24]/90 p-4 shadow-lg"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-[0.2em] text-[#EFBB6F]/70">
                  Utilisateur
                </p>

                <h3 className="mt-1 truncate font-serif text-2xl text-white">
                  {user.firstname}
                </h3>
              </div>

              <span className="rounded-full border border-[#EFBB6F]/30 bg-white/5 px-3 py-1 text-xs text-[#EFBB6F]">
                #{user.id}
              </span>
            </div>

            <p className="mt-3 break-all rounded-xl border border-white/10 bg-[#050B18]/80 px-3 py-2 text-sm text-white/70">
              {user.email}
            </p>

            <div className="mt-4 rounded-xl border border-white/10 bg-white/3 p-3">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                  Rôle
                </p>

                <span className="text-sm text-[#EFBB6F]">{user.role}</span>
              </div>

              <RoleButtons user={user} />
            </div>

            <div className="mt-4 flex justify-end">
              <AdminButtonBlue
                text="Supprimer"
                onClick={() => handleDelete(user.id)}
              />
            </div>
          </article>
        ))}
      </div>

      <div className="hidden md:block">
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
                    <RoleButtons user={user} />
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
        </div>
      </div>

      {users.length === 0 && (
        <p className="mt-4 text-white/50">Aucun utilisateur enregistré.</p>
      )}
    </section>
  );
}

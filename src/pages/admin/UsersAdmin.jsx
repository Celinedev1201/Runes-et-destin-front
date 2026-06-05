import { useEffect, useState } from "react";
import {
  getUsers,
  updateUserRole,
  deleteUser,
} from "../../services/UserService";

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
    const data = await updateUserRole(id, role);

    if (!data.success) {
      setError(data.message || "Erreur lors de la modification du rôle.");
      return;
    }

    setMessage("Rôle mis à jour.");
    loadUsers();
  }

  async function handleDelete(id) {
    const confirmDelete = confirm("Supprimer cet utilisateur ?");

    if (!confirmDelete) {
      return;
    }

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
    <div className="p-6 text-white">
      <h1 className="mb-6 text-3xl text-[#EFBB6F]">Gestion des utilisateurs</h1>

      {message && <p className="mb-4 text-green-400">{message}</p>}
      {error && <p className="mb-4 text-red-400">{error}</p>}

      <table className="w-full border-collapse overflow-hidden rounded-lg">
        <thead className="bg-[#EFBB6F]/20 text-[#EFBB6F]">
          <tr>
            <th className="p-3 text-left">ID</th>
            <th className="p-3 text-left">Prénom</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Rôle</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-b border-white/10">
              <td className="p-3">{user.id}</td>
              <td className="p-3">{user.firstname}</td>
              <td className="p-3">{user.email}</td>

              <td className="p-3">
                <select
                  value={user.role}
                  onChange={(event) =>
                    handleRoleChange(user.id, event.target.value)
                  }
                  className="rounded bg-white px-2 py-1 text-[#070F24]"
                >
                  <option value="member">member</option>
                  <option value="admin">admin</option>
                </select>
              </td>

              <td className="p-3">
                <button
                  type="button"
                  onClick={() => handleDelete(user.id)}
                  className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

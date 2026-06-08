import { useEffect, useState } from "react";
import { getUsers } from "../../../services/UserService";

export default function LastMembers() {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    async function loadMembers() {
      const data = await getUsers();

      if (data.success) {
        setMembers(data.users.slice(0, 10));
      }
    }

    loadMembers();
  }, []);

  return (
    <section className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-5 shadow-xl">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-2xl text-[#EFBB6F]">
          10 derniers membres inscrits
        </h2>
      </div>

      <div className="space-y-3">
        {members.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3"
          >
            <div>
              <p className="font-semibold text-white">{user.firstname}</p>
              <p className="text-sm text-white/50">{user.email}</p>
            </div>

            <span className="rounded-full border border-[#EFBB6F]/40 px-3 py-1 text-xs text-[#EFBB6F]">
              {user.role}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

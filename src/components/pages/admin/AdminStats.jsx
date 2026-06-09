import { useEffect, useState } from "react";
import { getAdminStats } from "../../../services/RuneService";

export default function AdminStats() {
  const [adminStats, setAdminStats] = useState({
    runes: 0,
    runes_total: 49,
    draws: 0,
    users: 0,
    active_runes: 0,
  });

  useEffect(() => {
    async function loadStats() {
      const response = await getAdminStats();

      if (response.success) {
        setAdminStats(response);
      }
    }

    loadStats();
  }, []);

  const stats = [
    {
      title: "Runes enregistrées",
      value: `${adminStats.runes} / ${adminStats.runes_total}`,
      icon: "📜",
      color: "border-purple-500/40",
    },
    {
      title: "Nombre de tirages",
      value: adminStats.draws,
      icon: "ᚱ",
      color: "border-blue-500/40",
    },
    {
      title: "Utilisateurs",
      value: adminStats.users,
      icon: "👥",
      color: "border-green-500/40",
    },
    {
      title: "Runes actives",
      value: adminStats.active_runes,
      icon: "✦",
      color: "border-[#EFBB6F]/40",
    },
  ];

  return (
    <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <article
          key={stat.title}
          className={`rounded-2xl border ${stat.color} bg-[#050B18]/80 p-5 shadow-xl`}
        >
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#EFBB6F]/30 bg-white/5 text-2xl">
              {stat.icon}
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-white/60">
                {stat.title}
              </p>

              <p className="mt-1 text-3xl font-semibold text-white">
                {stat.value}
              </p>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

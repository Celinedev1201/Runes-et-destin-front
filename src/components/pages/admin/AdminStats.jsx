export default function AdminStats() {
  const stats = [
    {
      title: "Ventes du mois",
      value: "0 €",
      icon: "💰",
      color: "border-purple-500/40",
    },
    {
      title: "Nombre de tirages",
      value: "0",
      icon: "ᚱ",
      color: "border-blue-500/40",
    },
    {
      title: "Utilisateurs",
      value: "2",
      icon: "👥",
      color: "border-green-500/40",
    },
    {
      title: "Runes actives",
      value: "0",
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
              <p className="text-xs uppercase text-white/60">{stat.title}</p>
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

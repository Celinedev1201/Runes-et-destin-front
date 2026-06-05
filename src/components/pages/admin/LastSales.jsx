export default function LastSales() {
  const sales = [
    {
      date: "13 mai 2024, 14:32",
      client: "Céline D.",
      draw: "Tirage à 5 runes",
      amount: "2,99 €",
      status: "Payé",
    },
    {
      date: "13 mai 2024, 11:18",
      client: "Marc L.",
      draw: "Tirage à 7 runes",
      amount: "4,99 €",
      status: "Payé",
    },
    {
      date: "12 mai 2024, 22:07",
      client: "Sophie M.",
      draw: "Tirage à 9 runes",
      amount: "7,99 €",
      status: "Payé",
    },
  ];

  return (
    <section className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-5 shadow-xl">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-2xl text-[#EFBB6F]">Dernières ventes</h2>

        <button className="rounded-lg border border-[#EFBB6F]/40 px-4 py-2 text-xs text-[#EFBB6F] hover:bg-[#EFBB6F] hover:text-[#070F24]">
          Voir toutes
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 text-xs uppercase text-white/50">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Tirage</th>
              <th className="px-4 py-3">Montant</th>
              <th className="px-4 py-3">Statut</th>
            </tr>
          </thead>

          <tbody>
            {sales.map((sale, index) => (
              <tr key={index} className="border-t border-white/10">
                <td className="px-4 py-3 text-white/70">{sale.date}</td>
                <td className="px-4 py-3">{sale.client}</td>
                <td className="px-4 py-3 text-white/70">{sale.draw}</td>
                <td className="px-4 py-3">{sale.amount}</td>
                <td className="px-4 py-3">
                  <span className="rounded-md border border-green-500/40 bg-green-500/10 px-3 py-1 text-green-400">
                    {sale.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

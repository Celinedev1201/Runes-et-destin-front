export default function LastDraws() {
  const draws = [];

  return (
    <section className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-5 shadow-xl">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-2xl text-[#EFBB6F]">Derniers tirages</h2>

        <button className="rounded-lg border border-[#EFBB6F]/40 px-4 py-2 text-xs text-[#EFBB6F] transition hover:bg-[#EFBB6F] hover:text-[#070F24]">
          Voir tous
        </button>
      </div>

      {draws.length === 0 ? (
        <div className="flex min-h-[250px] flex-col items-center justify-center rounded-xl border border-dashed border-white/10 text-center">
          <span className="text-5xl">ᚱ</span>

          <p className="mt-4 text-lg font-semibold text-white">
            Aucun tirage effectué
          </p>

          <p className="mt-2 max-w-sm text-sm text-white/50">
            Les derniers tirages apparaîtront ici lorsque les utilisateurs
            commenceront à consulter les runes.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase text-white/50">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Utilisateur</th>
                <th className="px-4 py-3">Tirage</th>
              </tr>
            </thead>

            <tbody>
              {draws.map((draw, index) => (
                <tr key={index} className="border-t border-white/10">
                  <td className="px-4 py-3 text-white/70">{draw.date}</td>

                  <td className="px-4 py-3">{draw.user}</td>

                  <td className="px-4 py-3 text-white/70">{draw.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

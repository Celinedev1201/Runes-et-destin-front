export default function GlossaireFilters({
  searchName,
  setSearchName,
  selectedAettir,
  setSelectedAettir,
  selectedDomaine,
  setSelectedDomaine,
  searchBienfaits,
  setSearchBienfaits,
  aettirs,
  domaines,
}) {
  return (
    <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <input
        type="text"
        placeholder="Nom de la rune..."
        value={searchName}
        onChange={(e) => setSearchName(e.target.value)}
        className="rounded-xl border border-[#EFBB6F]/30 bg-[#070F24]/80 px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-[#EFBB6F]"
      />

      <select
        value={selectedAettir}
        onChange={(e) => setSelectedAettir(e.target.value)}
        className="rounded-xl border border-[#EFBB6F]/30 bg-[#070F24]/80 px-4 py-3 text-white outline-none focus:border-[#EFBB6F]"
      >
        <option value="">Tous les aettirs</option>
        {aettirs.map((aettir) => (
          <option key={aettir} value={aettir}>
            {aettir}
          </option>
        ))}
      </select>

      <select
        value={selectedDomaine}
        onChange={(e) => setSelectedDomaine(e.target.value)}
        className="rounded-xl border border-[#EFBB6F]/30 bg-[#070F24]/80 px-4 py-3 text-white outline-none focus:border-[#EFBB6F]"
      >
        <option value="">Tous les domaines</option>
        {domaines.map((domaine) => (
          <option key={domaine} value={domaine}>
            {domaine}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Bienfait recherché..."
        value={searchBienfaits}
        onChange={(e) => setSearchBienfaits(e.target.value)}
        className="rounded-xl border border-[#EFBB6F]/30 bg-[#070F24]/80 px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-[#EFBB6F]"
      />
    </div>
  );
}

export default function RunePreview({ rune, interpretations }) {
  const filled = Object.values(interpretations).filter(
    (value) => value.trim() !== "",
  ).length;

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-[#0B1633] p-5">
        <p
          className={`inline-block text-6xl text-[#EFBB6F] ${
            rune.etat === "renversee" ? "rotate-180" : ""
          }`}
        >
          {rune.symbole || "ᚠ"}
        </p>

        <h2 className="mt-4 font-serif text-3xl text-[#EFBB6F]">
          {rune.nom || "Nom de la rune"}
        </h2>

        <p className="mt-2 text-white/60">État : {rune.etat}</p>

        <p className="mt-2 text-white/60">
          Aettir : {rune.aettir || "Non renseigné"}
        </p>

        <p className="mt-4 text-white/80">
          {rune.description_courte || "Description courte vide"}
        </p>
      </div>

      <div className="rounded-xl bg-[#0B1633] p-5">
        <p className="text-white/60">Interprétations remplies</p>
        <p className="mt-2 text-3xl text-[#EFBB6F]">{filled} / 40</p>
      </div>
    </div>
  );
}

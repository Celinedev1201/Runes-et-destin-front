import RuneStone from "./RuneStone";

export default function DrawResultGrid({ drawData, drawnRunes }) {
  return (
    <div className="mt-14 grid gap-8 md:grid-cols-3">
      {drawData.map((rune, index) => (
        <article
          key={`${rune.position}-${index}`}
          className="min-h-80 rounded-2xl border border-[#EFBB6F]/30 bg-[#050B18]/80 p-7 text-center shadow-xl backdrop-blur-sm"
        >
          <h2 className="mb-6 text-xl uppercase tracking-[0.25em] text-[#EFBB6F]">
            {rune.position}
          </h2>

          <RuneStone rune={drawnRunes[index]} />
        </article>
      ))}
    </div>
  );
}

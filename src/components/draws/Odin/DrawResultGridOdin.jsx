export default function DrawResultGridOdin({ drawnRunes }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {drawnRunes.map((rune) => (
        <article
          key={rune.position}
          className="rounded-2xl border border-[#EFBB6F]/20 bg-[#070F24]/80 p-4 text-center backdrop-blur-sm sm:p-6"
        >
          <p className="wrap-break-word text-[11px] uppercase tracking-[0.08em] text-[#EFBB6F] sm:text-xs sm:tracking-[0.2em]">
            {rune.position}
          </p>

          <div className="relative mx-auto mt-4 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
            <img
              src="/images/pierre.png"
              alt={`Rune ${rune.nom}`}
              className="absolute inset-0 h-full w-full object-contain"
            />

            <span
              className={`relative z-10 text-4xl text-[#EFBB6F] sm:text-5xl ${
                rune.etat === "renversee" ? "rotate-180" : ""
              }`}
            >
              {rune.symbole}
            </span>
          </div>

          <h3 className="mt-4 wrap-break-word font-serif text-xl text-white sm:text-2xl">
            {rune.nom}
          </h3>

          <p className="mt-2 text-[11px] uppercase tracking-widest text-white/45 sm:text-xs sm:tracking-[0.15em]">
            {rune.etat}
          </p>

          <p className="mt-5 whitespace-pre-line text-left text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
            {rune.interpretation}
          </p>
        </article>
      ))}
    </div>
  );
}

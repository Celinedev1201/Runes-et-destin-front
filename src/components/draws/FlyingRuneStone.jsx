export default function FlyingRuneStone({ rune, targetIndex, step }) {
  if (!rune) {
    return null;
  }

  const targetClasses = [
    "md:-translate-x-[330px]",
    "md:translate-x-[330px]",
    "md:translate-x-0",
  ];

  const stepClasses = {
    out: "-translate-y-24 scale-75 opacity-100",
    pause: "-translate-y-32 scale-90 opacity-100",
    slide: `${targetClasses[targetIndex]} translate-y-0 scale-100 opacity-100`,
    flip: `${targetClasses[targetIndex]} translate-y-0 scale-100 opacity-100 rotate-y-180`,
  };

  const showRune = step === "flip";

  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 z-40 h-28 w-28 -translate-x-1/2 -translate-y-1/2">
      <div
        className={`relative flex h-full w-full items-center justify-center transition-all duration-700 ease-in-out ${
          stepClasses[step] || ""
        }`}
      >
        <img
          src="/images/pierre.png"
          alt="Pierre runique"
          className="absolute inset-0 h-full w-full object-contain"
        />

        <span
          className={`relative z-10 text-5xl text-[#EFBB6F] drop-shadow transition-opacity duration-500 ${
            showRune ? "opacity-100" : "opacity-0"
          } ${rune.etat === "renversee" ? "rotate-180" : ""}`}
        >
          {rune.symbole}
        </span>
      </div>
    </div>
  );
}
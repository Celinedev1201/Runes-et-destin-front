import { useState } from "react";

export default function RuneStone({ rune }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!rune) {
    return (
      <div className="flex min-h-52 items-center justify-center text-sm italic text-white/50">
        En attente du tirage...
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group mx-auto block outline-none"
      >
        <div className="relative mx-auto mb-5 flex h-32 w-32 items-center justify-center transition duration-300 group-hover:scale-105">
          <img
            src="/images/pierre.png"
            alt="Pierre runique"
            className="absolute inset-0 h-full w-full object-contain"
          />

          <span
            className={`relative z-10 text-5xl text-[#EFBB6F] drop-shadow ${
              rune.etat === "renversee" ? "rotate-180" : ""
            }`}
          >
            {rune.symbole}
          </span>
        </div>

        <h3 className="font-serif text-3xl uppercase tracking-[0.15em] text-white">
          {rune.nom}
        </h3>

        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#EFBB6F]">
          {isOpen ? "Refermer le message" : "Découvrir le message"}
        </p>
      </button>

      {isOpen && (
        <div className="mt-6 border-t border-[#EFBB6F]/20 pt-5">
          <p className="mb-3 text-center text-xs uppercase tracking-[0.25em] text-[#EFBB6F]">
            Le message des Nornes
          </p>

          <p className="whitespace-pre-line text-justify text-sm leading-7 text-gray-300">
            {rune.interpretation ||
              "L’interprétation complète de cette rune sera révélée ici."}
          </p>
        </div>
      )}
    </div>
  );
}

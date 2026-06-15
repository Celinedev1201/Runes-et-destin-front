import { Link } from "react-router";

export default function RuneCard({ rune }) {
  return (
    <article className="rounded-2xl border border-[#EFBB6F]/20 bg-[#070F24]/80 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#EFBB6F]">
      <div className="mb-4 text-center text-6xl text-[#EFBB6F]">
        <span
          className={`inline-block ${
            rune.etat === "renversee" ? "rotate-180" : ""
          }`}
        >
          {rune.symbole}
        </span>
      </div>

      <h2 className="mb-2 text-center text-2xl font-bold text-white">
        {rune.nom}
      </h2>

      <p className="mb-4 text-center text-sm text-[#EFBB6F]">
        Aettir : {rune.aettir}
      </p>

      <p className="mb-6 text-center text-gray-300">
        {rune.description_courte}
      </p>

      <Link
        to={`/glossaire-des-runes/${rune.id}`}
        className="block rounded-xl bg-[#EFBB6F] px-4 py-3 text-center font-semibold text-[#070F24] transition hover:bg-[#CF9752]"
      >
        Découvrir
      </Link>
    </article>
  );
}

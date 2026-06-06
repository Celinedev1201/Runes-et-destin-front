import { Link } from "react-router";

export default function RunesAdmin() {
  return (
    <section className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-6 shadow-xl">
      <h2 className="font-serif text-2xl text-[#EFBB6F]">Gestion des runes</h2>

      <p className="mt-3 text-sm leading-6 text-white/60">
        Ajoutez, modifiez ou supprimez les runes utilisées dans les tirages et
        le glossaire.
      </p>

      <Link
        to="/admin/runes"
        className="mt-6 inline-block rounded-lg border border-[#EFBB6F] px-5 py-2 text-sm text-[#EFBB6F] hover:bg-[#EFBB6F] hover:text-[#070F24]"
      >
        Gérer les runes
      </Link>
    </section>
  );
}

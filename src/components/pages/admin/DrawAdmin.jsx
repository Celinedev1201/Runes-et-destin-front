export default function DrawAdmin() {
  return (
    <section className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-6 shadow-xl">
      <h2 className="font-serif text-2xl text-[#EFBB6F]">
        Gestion des tirages
      </h2>

      <p className="mt-3 text-sm leading-6 text-white/60">
        Gérez les tirages gratuits, premium, leurs positions et leurs
        paramètres.
      </p>

      <button className="mt-6 rounded-lg border border-[#EFBB6F] px-5 py-2 text-sm text-[#EFBB6F] hover:bg-[#EFBB6F] hover:text-[#070F24]">
        Gérer les tirages
      </button>
    </section>
  );
}

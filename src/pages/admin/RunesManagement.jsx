import RuneForm from "../../components/pages/admin/RuneForm";

export default function RunesManagement() {
  return (
    <main className="min-h-screen bg-[#070F24] px-6 pt-32 pb-16 text-white">
      <section className="mx-auto max-w-5xl">
        <h1 className="font-serif text-4xl text-[#EFBB6F]">
          Gestion des runes
        </h1>

        <p className="mt-3 mb-8 text-white/60">
          Ajoutez une rune et ses interprétations de tirage.
        </p>

        <RuneForm />
      </section>
    </main>
  );
}

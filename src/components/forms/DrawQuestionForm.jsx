export default function DrawQuestionForm({
  question,
  setQuestion,
  category,
  setCategory,
  onStart,
}) {
  function handleSubmit(event) {
    event.preventDefault();

    if (category === "") {
      return;
    }

    onStart();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl rounded-2xl border border-[#EFBB6F]/30 bg-[#050B18]/80 p-8 shadow-xl backdrop-blur-sm"
    >
      <h2 className="mb-6 text-center font-serif text-3xl uppercase tracking-[0.15em] text-[#EFBB6F]">
        Préparez votre tirage
      </h2>

      <p className="mb-8 text-center text-white/70">
        Prenez quelques instants pour vous recentrer avant d'interroger les
        Nornes.
      </p>

      <div className="mb-6 flex flex-col gap-2">
        <label className="text-sm uppercase tracking-[0.2em] text-[#EFBB6F]">
          Votre question (facultative)
        </label>

        <textarea
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          rows="4"
          placeholder="Quelle situation souhaitez-vous éclaircir ?"
          className="resize-none rounded-xl border border-[#EFBB6F]/20 bg-[#070F24]/80 px-4 py-3 text-white outline-none transition focus:border-[#EFBB6F]"
        />
      </div>

      <div className="mb-8 flex flex-col gap-2">
        <label className="text-sm uppercase tracking-[0.2em] text-[#EFBB6F]">
          Domaine du tirage
        </label>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="rounded-xl border border-[#EFBB6F]/20 bg-[#070F24]/80 px-4 py-3 text-white outline-none transition focus:border-[#EFBB6F]"
        >
          <option value="">Choisir un domaine</option>

          <option value="generale">Général</option>
          <option value="amour">Amour</option>
          <option value="travail">Travail</option>
          <option value="finances">Finances</option>
          <option value="sante">Santé</option>
          <option value="spiritualite">Spiritualité</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-[#EFBB6F] px-6 py-4 font-semibold uppercase tracking-[0.15em] text-[#070F24] transition hover:bg-[#CF9752]"
      >
        Commencer le tirage
      </button>
    </form>
  );
}

import { useState } from "react";
import Separator from "../../components/deco/Separator";
import DrawQuestionForm from "../../components/forms/DrawQuestionForm";
import DrawAnimation from "../../components/draws/DrawAnimation";
import AdminButtonGold from "../../components/buttons/AdminButtonGold";
import { createNornesDraw } from "../../services/DrawService";

export default function TirageGratuit() {
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState("");
  const [drawStarted, setDrawStarted] = useState(false);
  const [drawData, setDrawData] = useState([]);
  const [message, setMessage] = useState("");
  const [isLoadingDraw, setIsLoadingDraw] = useState(false);

  async function handleStartDraw() {
    setMessage("");
    setIsLoadingDraw(true);

    try {
      const response = await createNornesDraw(question, category);

      if (!response.success) {
        setMessage(response.message || "Erreur lors du tirage.");
        return;
      }

      const formattedDraw = response.draw.map((item) => ({
        position: item.position,
        symbole: item.rune.symbole,
        nom: item.rune.nom,
        etat: item.rune.etat,
        interpretation: item.interpretation,
      }));

      setDrawData(formattedDraw);
      setDrawStarted(true);
    } catch (error) {
      console.error(error);
      setMessage("Erreur de connexion au serveur.");
    } finally {
      setIsLoadingDraw(false);
    }
  }

  function handleResetDraw() {
    setQuestion("");
    setCategory("");
    setDrawStarted(false);
    setDrawData([]);
    setMessage("");
  }

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-24 text-white">
      <div className="fixed inset-0">
        <img
          src="/images/fond_nornes.png"
          alt="Fond du tirage des Nornes"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="fixed inset-0 bg-linear-to-b from-[#000000]/75 via-[#000000]/60 to-[#000000]/70" />

      <section className="relative z-10 mx-auto max-w-6xl text-center">
        <h1 className="font-serif text-4xl uppercase tracking-[0.2em] text-[#EFBB6F] md:text-6xl">
          Tirage des Nornes
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-white/85">
          Concentrez-vous sur votre question, puis laissez les runes révéler le
          passé, le présent et le futur.
        </p>

        <div className="mx-auto mt-8 max-w-md">
          <Separator />
        </div>

        {message && (
          <p className="mx-auto mt-8 max-w-2xl rounded-2xl border border-red-400/30 bg-red-950/40 px-6 py-4 text-sm text-red-200">
            {message}
          </p>
        )}

        {!drawStarted ? (
          <div className="mt-12">
            <DrawQuestionForm
              question={question}
              setQuestion={setQuestion}
              category={category}
              setCategory={setCategory}
              onStart={handleStartDraw}
              isLoading={isLoadingDraw}
            />
          </div>
        ) : (
          <>
            {question && (
              <p className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/70 px-6 py-4 text-sm italic text-white/80 backdrop-blur-sm">
                « {question} »
              </p>
            )}

            <DrawAnimation drawData={drawData} />

            <div className="mt-12 flex justify-center">
              <AdminButtonGold
                text="Nouveau tirage"
                onClick={handleResetDraw}
              />
            </div>
          </>
        )}
      </section>
    </main>
  );
}

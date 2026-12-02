import { useRef, useState } from "react";
import Separator from "../../components/deco/Separator";
import DrawQuestionForm from "../../components/forms/DrawQuestionForm";
import DrawAnimation from "../../components/draws/DrawAnimation";
import AdminButtonGold from "../../components/buttons/AdminButtonGold";
import { createNornesDraw } from "../../services/DrawService";
import { Helmet } from "react-helmet-async";
import fondNornes from "../../assets/optimized/fond_nornes-1600w.jpg";
import ResponsiveBackgroundImage from "../../components/deco/ResponsiveBackgroundImage";

export default function TirageGratuit() {
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState("");
  const [drawStarted, setDrawStarted] = useState(false);
  const [drawData, setDrawData] = useState([]);
  const [drawnRunes, setDrawnRunes] = useState([]);
  const [message, setMessage] = useState("");
  const [isLoadingDraw, setIsLoadingDraw] = useState(false);
  const [showDescriptions, setShowDescriptions] = useState(false);

  const descriptionsRef = useRef(null);

  async function handleStartDraw() {
    setMessage("");
    setIsLoadingDraw(true);
    setShowDescriptions(false);
    setDrawnRunes([]);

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

  function handleDrawComplete() {
    setTimeout(() => {
      setShowDescriptions(true);

      descriptionsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 2000);
  }

  function handleResetDraw() {
    setQuestion("");
    setCategory("");
    setDrawStarted(false);
    setDrawData([]);
    setDrawnRunes([]);
    setMessage("");
    setShowDescriptions(false);
  }

  return (
    <main className="relative min-h-screen px-6 py-24 text-white">
      <Helmet>
        <title>Tirage des Nornes - Runes et Destin</title>
        <meta
          name="description"
          content="Posez votre question et tirez gratuitement trois runes nordiques avec le tirage des Nornes pour recevoir une interprétation claire."
        />
      </Helmet>
      <div className="fixed inset-0">
        <ResponsiveBackgroundImage
          mobileSrc="/assets/fond_nornes-900w.jpg"
          desktopSrc={fondNornes}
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

            <div className="mt-12">
              <DrawAnimation
                drawData={drawData}
                onDrawnRunesChange={setDrawnRunes}
                onDrawComplete={handleDrawComplete}
              />
            </div>

            {showDescriptions && (
              <section ref={descriptionsRef} className="mt-20 text-left">
                <h2 className="text-center font-serif text-3xl! uppercase tracking-[0.18em] text-[#EFBB6F]">
                  Interprétations
                </h2>

                <div className="mx-auto mt-6 max-w-md">
                  <Separator />
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {drawnRunes.map((rune) => (
                    <article
                      key={rune.position}
                      className="rounded-2xl border border-[#EFBB6F]/20 bg-[#070F24]/80 p-6 text-center backdrop-blur-sm"
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-[#EFBB6F]">
                        {rune.position}
                      </p>

                      <div className="relative mx-auto mt-4 flex h-28 w-28 items-center justify-center">
                        <img
                          src="/images/pierre.png"
                          alt={`Rune ${rune.nom}`}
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

                      <h3 className="mt-4 font-serif text-2xl text-white">
                        {rune.nom}
                      </h3>

                      <p className="mt-2 text-xs uppercase tracking-[0.15em] text-white/45">
                        {rune.etat}
                      </p>

                      <p className="mt-5 whitespace-pre-line text-left text-base leading-8 text-white/85">
                        {rune.interpretation}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            )}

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

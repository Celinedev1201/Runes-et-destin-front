import { useRef, useState } from "react";
import Separator from "../../components/deco/Separator";
import DrawQuestionForm from "../../components/forms/DrawQuestionForm";
import DrawAnimationOdin from "../../components/draws/odin/DrawAnimationOdin";
import AdminButtonGold from "../../components/buttons/AdminButtonGold";
import DrawResultGridOdin from "../../components/draws/odin/DrawResultGridOdin";
import { createOdinDraw } from "../../services/DrawService";
import { Helmet } from "react-helmet-async";
import fondNornes from "../../assets/optimized/fond_nornes-1600w.jpg";
import ResponsiveBackgroundImage from "../../components/deco/ResponsiveBackgroundImage";

export default function TiragesPremium() {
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
      const response = await createOdinDraw(question, category);

      if (!response.success) {
        setMessage(response.message || "Erreur lors du tirage.");
        return;
      }

      const formattedDraw = response.draw.map((item) => ({
        ordre: item.ordre,
        position: item.position,
        role: item.role,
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
        <title>Le Cercle d'Odin - Runes et Destin</title>
        <meta
          name="description"
          content="Posez votre question et tirez neuf runes nordiques avec le Cercle d'Odin pour recevoir une interprétation claire et complète."
        />
      </Helmet>
      <div className="fixed inset-0">
        <ResponsiveBackgroundImage
          mobileSrc="/assets/fond_nornes-900w.jpg"
          desktopSrc={fondNornes}
          alt="Fond du Cercle d'Odin"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="fixed inset-0 bg-linear-to-b from-[#000000]/75 via-[#000000]/60 to-[#000000]/70" />

      <section className="relative z-10 mx-auto max-w-6xl text-center">
        <h1 className="font-serif text-4xl uppercase tracking-[0.2em] text-[#EFBB6F] md:text-6xl">
          Le Cercle d'Odin
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-white/85">
          Concentrez-vous sur votre question, puis laissez les neuf runes
          révéler la situation, ses racines, ses obstacles et le message final
          d'Odin.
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
              <DrawAnimationOdin
                drawData={drawData}
                onDrawnRunesChange={setDrawnRunes}
                onDrawComplete={handleDrawComplete}
              />
            </div>

            {showDescriptions && (
              <section ref={descriptionsRef} className="mt-20 text-left">
                <h2 className="text-center font-serif text-3xl! uppercase tracking-[0.18em] text-[#EFBB6F]">
                  Interprétations du Cercle
                </h2>

                <div className="mx-auto mt-6 max-w-md">
                  <Separator />
                </div>

                <div className="mt-10">
                  <DrawResultGridOdin drawnRunes={drawnRunes} />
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

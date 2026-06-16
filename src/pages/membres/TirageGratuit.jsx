import { useState } from "react";
import Separator from "../../components/deco/Separator";
import RuneBag from "../../components/draws/RuneBag";
import RuneStone from "../../components/draws/RuneStone";
import FlyingRuneStone from "../../components/draws/FlyingRuneStone";
import DrawQuestionForm from "../../components/forms/DrawQuestionForm";

const fakeRunes = [
  {
    position: "Passé",
    symbole: "ᚠ",
    nom: "Fehu",
    etat: "droite",
    interpretation:
      "Dans le passé, Fehu indique une période marquée par les ressources, les acquis ou la construction d’une sécurité matérielle. Ce qui a été obtenu auparavant influence encore la situation actuelle.",
  },
  {
    position: "Présent",
    symbole: "ᚢ",
    nom: "Uruz",
    etat: "droite",
    interpretation:
      "Dans le présent, Uruz révèle une force intérieure disponible. La situation demande courage, endurance et capacité à traverser une transformation sans fuir l’effort nécessaire.",
  },
  {
    position: "Futur",
    symbole: "ᚱ",
    nom: "Raidho",
    etat: "renversee",
    interpretation:
      "Dans le futur, Raidho renversée invite à ralentir et à revoir la direction prise. Un détour, un retard ou un ajustement peut être nécessaire avant d’avancer plus justement.",
  },
];

export default function TirageGratuit() {
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState("");
  const [drawStarted, setDrawStarted] = useState(false);

  const [drawnRunes, setDrawnRunes] = useState([]);
  const [isShaking, setIsShaking] = useState(false);
  const [flyingRune, setFlyingRune] = useState(null);
  const [flyingIndex, setFlyingIndex] = useState(null);
  const [flyingStep, setFlyingStep] = useState(null);

  function handleStartDraw() {
    setDrawStarted(true);
  }

  function handleDrawRune() {
    if (isShaking || flyingRune || drawnRunes.length >= 3) {
      return;
    }

    const index = drawnRunes.length;
    const selectedRune = fakeRunes[index];

    setIsShaking(true);

    setTimeout(() => {
      setIsShaking(false);
      setFlyingRune(selectedRune);
      setFlyingIndex(index);
      setFlyingStep("out");

      setTimeout(() => {
        setFlyingStep("pause");
      }, 300);

      setTimeout(() => {
        setFlyingStep("slide");
      }, 650);

      setTimeout(() => {
        setFlyingStep("flip");
      }, 1200);

      setTimeout(() => {
        setDrawnRunes((current) => [...current, selectedRune]);
        setFlyingRune(null);
        setFlyingIndex(null);
        setFlyingStep(null);
      }, 1700);
    }, 500);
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

        {!drawStarted ? (
          <div className="mt-12">
            <DrawQuestionForm
              question={question}
              setQuestion={setQuestion}
              category={category}
              setCategory={setCategory}
              onStart={handleStartDraw}
            />
          </div>
        ) : (
          <>
            {question && (
              <p className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/70 px-6 py-4 text-sm italic text-white/80 backdrop-blur-sm">
                « {question} »
              </p>
            )}

            <RuneBag
              onClick={handleDrawRune}
              isShaking={isShaking}
              disabled={drawnRunes.length >= 3 || Boolean(flyingRune)}
            />

            <FlyingRuneStone
              rune={flyingRune}
              targetIndex={flyingIndex}
              step={flyingStep}
            />

            <p className="mt-5 text-sm italic text-[#EFBB6F]">
              {drawnRunes.length < 3
                ? `Cliquez sur le sac pour tirer la rune ${
                    drawnRunes.length + 1
                  }/3`
                : "Votre tirage est complet."}
            </p>

            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {fakeRunes.map((rune, index) => (
                <article
                  key={rune.position}
                  className="min-h-80 rounded-2xl border border-[#EFBB6F]/30 bg-[#050B18]/80 p-7 text-center shadow-xl backdrop-blur-sm"
                >
                  <h2 className="mb-6 text-xl uppercase tracking-[0.25em] text-[#EFBB6F]">
                    {rune.position}
                  </h2>

                  <RuneStone rune={drawnRunes[index]} />
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}

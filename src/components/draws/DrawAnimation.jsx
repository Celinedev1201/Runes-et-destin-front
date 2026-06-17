import { useEffect, useState } from "react";
import RuneBag from "./RuneBag";
import FlyingRuneStone from "./FlyingRuneStone";

export default function DrawAnimation({
  drawData,
  onDrawnRunesChange,
  onDrawComplete,
}) {
  const [drawnRunes, setDrawnRunes] = useState([]);
  const [isShaking, setIsShaking] = useState(false);
  const [flyingRune, setFlyingRune] = useState(null);
  const [flyingIndex, setFlyingIndex] = useState(null);
  const [flyingStep, setFlyingStep] = useState(null);

  const drawFinished = drawnRunes.length === 3;

  useEffect(() => {
    onDrawnRunesChange?.(drawnRunes);

    if (drawFinished) {
      onDrawComplete?.(drawnRunes);
    }
  }, [drawnRunes, drawFinished, onDrawnRunesChange, onDrawComplete]);

  function handleDrawRune() {
    if (
      isShaking ||
      flyingRune ||
      drawFinished ||
      drawData.length < 3
    ) {
      return;
    }

    const index = drawnRunes.length;
    const selectedRune = drawData[index];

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
    <div className="relative mx-auto flex min-h-107.5 max-w-4xl items-center justify-center">
      <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 md:block">
        {drawnRunes[0] && <DrawnRuneCard rune={drawnRunes[0]} />}
      </div>

      <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 md:block">
        {drawnRunes[1] && <DrawnRuneCard rune={drawnRunes[1]} />}
      </div>

      <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
        {drawnRunes[2] && <DrawnRuneCard rune={drawnRunes[2]} isCenter />}
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div
          className={`
            transition-opacity duration-1000
            ${drawFinished ? "opacity-0" : "opacity-100"}
          `}
        >
          <RuneBag
            onClick={handleDrawRune}
            isShaking={isShaking}
            disabled={drawFinished || Boolean(flyingRune)}
          />
        </div>

        <FlyingRuneStone
          rune={flyingRune}
          targetIndex={flyingIndex}
          step={flyingStep}
        />

        <p className="mt-5 text-sm italic text-[#EFBB6F]">
          {drawnRunes.length < 3
            ? `Cliquez sur le sac pour tirer la rune ${drawnRunes.length + 1}/3`
            : "Votre tirage est complet."}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 md:hidden">
          {drawnRunes.map((rune) => (
            <DrawnRuneCard key={rune.position} rune={rune} />
          ))}
        </div>
      </div>
    </div>
  );
}

function DrawnRuneCard({ rune, isCenter = false }) {
  return (
    <div
      className={`
        relative flex flex-col items-center text-center
        ${isCenter ? "z-30" : "z-20"}
      `}
    >
      <div className="relative flex h-28 w-28 items-center justify-center">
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

      <p className="mt-2 font-serif text-lg text-white">{rune.nom}</p>

      <p className="mt-1 text-xs uppercase tracking-[0.15em] text-white/50">
        {rune.position}
      </p>
    </div>
  );
}
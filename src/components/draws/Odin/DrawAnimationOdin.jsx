import { useEffect, useState } from "react";
import RuneBagOdin from "./RuneBagOdin";
import FlyingRuneStoneOdin from "./FlyingRuneStoneOdin";

const ODIN_RUNE_COUNT = 9;
const CIRCLE_RADIUS_X = 46;
const CIRCLE_RADIUS_Y = 36;

const ODIN_SLOTS = Array.from({ length: ODIN_RUNE_COUNT }, (_, index) => {
  const angle = (((index * 360) / ODIN_RUNE_COUNT - 90) * Math.PI) / 180;

  return {
    left: `${50 + Math.cos(angle) * CIRCLE_RADIUS_X}%`,
    top: `${50 + Math.sin(angle) * CIRCLE_RADIUS_Y}%`,
  };
});

export default function DrawAnimationOdin({
  drawData,
  onDrawnRunesChange,
  onDrawComplete,
}) {
  const [drawnRunes, setDrawnRunes] = useState([]);
  const [isShaking, setIsShaking] = useState(false);
  const [flyingRune, setFlyingRune] = useState(null);
  const [flyingIndex, setFlyingIndex] = useState(null);
  const [flyingStep, setFlyingStep] = useState(null);

  const drawFinished = drawnRunes.length === ODIN_RUNE_COUNT;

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
      drawData.length < ODIN_RUNE_COUNT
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

      setTimeout(() => setFlyingStep("pause"), 300);
      setTimeout(() => setFlyingStep("slide"), 650);
      setTimeout(() => setFlyingStep("flip"), 1200);

      setTimeout(() => {
        setDrawnRunes((current) => [...current, selectedRune]);
        setFlyingRune(null);
        setFlyingIndex(null);
        setFlyingStep(null);
      }, 1700);
    }, 500);
  }

  return (
    <div className="relative mx-auto flex w-full max-w-5xl items-center justify-center">
      <div className="relative hidden aspect-square w-full max-w-155 -translate-y-10 md:block lg:max-w-165">
        {drawnRunes.map((rune, index) => {
          const slot = ODIN_SLOTS[index];

          return (
            <div
              key={`${rune.position}-${index}`}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: slot.left,
                top: slot.top,
              }}
            >
              <DrawnRuneCard rune={rune} />
            </div>
          );
        })}

        <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <div
            className={`transition-opacity duration-1000 ${
              drawFinished ? "opacity-0" : "opacity-100"
            }`}
          >
            <RuneBagOdin
              onClick={handleDrawRune}
              isShaking={isShaking}
              disabled={drawFinished || Boolean(flyingRune)}
            />
          </div>

          <FlyingRuneStoneOdin
            rune={flyingRune}
            targetIndex={flyingIndex}
            step={flyingStep}
          />

          <p className="mt-1 text-sm italic text-[#EFBB6F]">
            {drawnRunes.length < ODIN_RUNE_COUNT
              ? `Cliquez sur le sac pour tirer la rune ${
                  drawnRunes.length + 1
                }/${ODIN_RUNE_COUNT}`
              : "Le Cercle d'Odin est complet."}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center md:hidden">
        <div
          className={`transition-opacity duration-1000 ${
            drawFinished ? "opacity-0" : "opacity-100"
          }`}
        >
          <RuneBagOdin
            onClick={handleDrawRune}
            isShaking={isShaking}
            disabled={drawFinished || Boolean(flyingRune)}
          />
        </div>

        <FlyingRuneStoneOdin
          rune={flyingRune}
          targetIndex={flyingIndex}
          step={flyingStep}
        />

        <p className="mt-5 text-sm italic text-[#EFBB6F]">
          {drawnRunes.length < ODIN_RUNE_COUNT
            ? `Cliquez sur le sac pour tirer la rune ${
                drawnRunes.length + 1
              }/${ODIN_RUNE_COUNT}`
            : "Le Cercle d'Odin est complet."}
        </p>

        <div className="mt-8 grid grid-cols-3 gap-4">
          {drawnRunes.map((rune, index) => (
            <DrawnRuneCard key={`${rune.position}-${index}`} rune={rune} />
          ))}
        </div>
      </div>
    </div>
  );
}

function DrawnRuneCard({ rune }) {
  return (
    <div className="relative flex flex-col items-center text-center">
      <div className="relative flex h-18 w-18 items-center justify-center lg:h-20 lg:w-20">
        <img
          src="/images/pierre.png"
          alt={`Rune ${rune.nom}`}
          className="absolute inset-0 h-full w-full object-contain"
        />

        <span
          className={`relative z-10 text-3xl text-[#EFBB6F] drop-shadow lg:text-4xl ${
            rune.etat === "renversee" ? "rotate-180" : ""
          }`}
        >
          {rune.symbole}
        </span>
      </div>

      <p className="mt-1 font-serif text-sm text-white lg:text-base">
        {rune.nom}
      </p>

      <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-white/50 lg:text-xs">
        {rune.position}
      </p>
    </div>
  );
}

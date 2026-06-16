import { useState } from "react";
import RuneBag from "./RuneBag";
import FlyingRuneStone from "./FlyingRuneStone";
import DrawResultGrid from "./DrawResultGrid";

export default function DrawAnimation({ drawData }) {
  const [drawnRunes, setDrawnRunes] = useState([]);
  const [isShaking, setIsShaking] = useState(false);
  const [flyingRune, setFlyingRune] = useState(null);
  const [flyingIndex, setFlyingIndex] = useState(null);
  const [flyingStep, setFlyingStep] = useState(null);

  function handleDrawRune() {
    if (
      isShaking ||
      flyingRune ||
      drawnRunes.length >= 3 ||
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
    <>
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
          ? `Cliquez sur le sac pour tirer la rune ${drawnRunes.length + 1}/3`
          : "Votre tirage est complet."}
      </p>

      <DrawResultGrid drawData={drawData} drawnRunes={drawnRunes} />
    </>
  );
}

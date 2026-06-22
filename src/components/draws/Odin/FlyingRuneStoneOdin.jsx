const ODIN_RUNE_COUNT = 9;
const CIRCLE_RADIUS = 38;

const ODIN_TARGETS = Array.from({ length: ODIN_RUNE_COUNT }, (_, index) => {
  const angle = (((index * 360) / ODIN_RUNE_COUNT - 90) * Math.PI) / 180;

  return {
    x: Math.cos(angle) * CIRCLE_RADIUS,
    y: Math.sin(angle) * CIRCLE_RADIUS,
  };
});

export default function FlyingRuneStoneOdin({ rune, targetIndex, step }) {
  if (!rune) {
    return null;
  }

  const target = ODIN_TARGETS[targetIndex] || { x: 0, y: 0 };
  const showRune = step === "flip";

  const isMoving = step === "slide" || step === "flip";

  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 z-40 h-20 w-20 -translate-x-1/2 -translate-y-1/2 lg:h-24 lg:w-24">
      <div
        className={`
          relative flex h-full w-full items-center justify-center
          transition-all duration-700 ease-in-out
          ${step === "out" ? "-translate-y-24 scale-75 opacity-100" : ""}
          ${step === "pause" ? "-translate-y-32 scale-90 opacity-100" : ""}
          ${isMoving ? "scale-100 opacity-100" : ""}
        `}
        style={
          isMoving
            ? {
                transform: `translate(${target.x}%, ${target.y}%)`,
              }
            : undefined
        }
      >
        <img
          src="/images/pierre.png"
          alt="Pierre runique"
          className="absolute inset-0 h-full w-full object-contain"
        />

        <span
          className={`relative z-10 text-4xl text-[#EFBB6F] drop-shadow transition-opacity duration-500 ${
            showRune ? "opacity-100" : "opacity-0"
          } ${rune.etat === "renversee" ? "rotate-180" : ""}`}
        >
          {rune.symbole}
        </span>
      </div>
    </div>
  );
}

export default function RuneBag({ onClick, isShaking, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="mt-12 outline-none"
    >
      <img
        src="/images/sac_runes.png"
        alt="Sac de runes"
        className={`mx-auto w-lg transition duration-300 ${
          isShaking ? "animate-bounce" : ""
        } ${
          disabled
            ? "cursor-default opacity-60"
            : "cursor-pointer hover:scale-105"
        }`}
      />
    </button>
  );
}

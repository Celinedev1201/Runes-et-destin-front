export default function RuneBagOdin({ onClick, isShaking, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="outline-none"
    >
      <img
        src="/images/sac_runes.png"
        alt="Sac de runes"
        className={`mx-auto w-64 translate-x-3 transition duration-300 ${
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

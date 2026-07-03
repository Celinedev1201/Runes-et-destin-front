export default function AdminButtonGold({
  text,
  icon,
  type = "button",
  onClick,
  disabled = false,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        flex min-h-12 min-w-12 items-center justify-center gap-2
        px-6! py-3!
        rounded-[15px]
        border border-[#CF9752]
        bg-[linear-gradient(to_right,#FBCC8D,#D2A167)]
        text-[#070F24]
        font-medium
        transition-all duration-200
        hover:border-[#CF9752]
        hover:bg-[linear-gradient(to_right,#FFFFFF,#F6F0E8)]
        active:border-[#CF9752]
        active:bg-[linear-gradient(to_right,#FFF4E4,#FBCC8D)]
        active:underline
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#EFBB6F]
        focus-visible:ring-offset-2
        focus-visible:ring-offset-[#070F24]
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${className}
      `}
    >
      {icon && (
        <span aria-hidden="true" className="flex items-center">
          {icon}
        </span>
      )}

      <span>{text}</span>
    </button>
  );
}

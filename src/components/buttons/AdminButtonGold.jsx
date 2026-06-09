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
        flex items-center gap-2
        px-6! py-1!
        rounded-[15px]
        border border-[#CF9752]
        bg-[linear-gradient(to_right,#FBCC8D,#D2A167)]
        text-[#070F24] font-medium
        transition-all duration-200
        hover:text-[#070F24] hover:bg-[linear-gradient(to_right,#FFFFFF,#F6F0E8)] hover:border-[#CF9752]
        active:text-[#070F24] active:underline active:bg-[linear-gradient(to_right,#FFF4E4,#FBCC8D)] active:border-[#CF9752]
        disabled:cursor-not-allowed disabled:opacity-50
        ${className}
      `}
    >
      {icon && <span className="flex items-center text-[#070F24]">{icon}</span>}
      <span>{text}</span>
    </button>
  );
}

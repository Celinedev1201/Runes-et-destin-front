export default function AdminButtonBlue({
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
        bg-[#070F24]
        text-white
        font-medium
        transition-all duration-200
        hover:text-[#070F24] hover:bg-white hover:border-[#CF9752]
        active:text-[#070F24] active:underline active:bg-white active:border-[#CF9752]
        disabled:cursor-not-allowed disabled:opacity-50
        ${className}
      `}
    >
      {icon && <span className="flex items-center text-white">{icon}</span>}
      <span>{text}</span>
    </button>
  );
}

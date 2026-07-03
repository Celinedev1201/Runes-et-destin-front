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
        flex min-h-12 min-w-12 items-center justify-center gap-2
        px-6! py-3!
        rounded-[15px]
        border border-[#CF9752]
        bg-[#070F24]
        text-white
        font-medium
        transition-all duration-200
        hover:border-[#CF9752] hover:bg-white hover:text-[#070F24]
        active:border-[#CF9752] active:bg-white active:text-[#070F24] active:underline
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

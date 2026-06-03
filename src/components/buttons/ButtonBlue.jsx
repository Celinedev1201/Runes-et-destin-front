export default function ButtonBlue({ text, icon, type = "button", onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="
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
      "
    >
      {icon && (
        <span className="flex items-center text-white group-hover:text-[#070F24]">
          {icon}
        </span>
      )}

      <span>{text}</span>
    </button>
  );
}

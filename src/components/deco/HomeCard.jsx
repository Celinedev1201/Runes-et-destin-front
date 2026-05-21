export default function HomeCarde({
  title,
  description,
  icon, // peut être : string, JSX, image, svg
}) {
  return (
    <article className="relative w-55 min-h-45 rounded-2xl border border-[#EFBB6F] bg-[#070F24]/75 px-5 py-6 text-center text-amber-50 shadow-lg backdrop-blur-sm">
      
      {/* ICON */}
      <div className="mb-5 flex justify-center">
        {typeof icon === "string" ? (
          <img src={icon} alt="" className="w-24 h-24 object-contain" />
        ) : (
          <div className="text-4xl text-[#EFBB6F]">
            {icon}
          </div>
        )}
      </div>

      {/* TITLE */}
      <h3 className="mb-3 font-serif text-lg uppercase tracking-wide text-white">
        {title}
      </h3>

      {/* DESCRIPTION */}
      <p className=" italic text-white">
        {description}
      </p>

      {/* DECOR */}
      <div className="absolute bottom-5 left-1/2 h-px w-20 -translate-x-1/2 bg-linear-to-r from-transparent via-[#EFBB6F] to-transparent" />
    </article>
  );
}


export default function HomeCard({
  title,
  description,
  icon,
}) {
  return (
   <article className="relative w-full max-w-60 min-h-80 rounded-2xl border border-[#EFBB6F] bg-[#070F24]/75 px-6 py-6 text-center text-white overflow-hidden">
      {/* ICON */}
      <div className="mb-2 flex justify-center">
        {typeof icon === "string" ? (
          <img src={icon} alt="" className="w-24 h-24 object-contain" />
        ) : (
          <div className="text-4xl text-[#EFBB6F]">
            {icon}
          </div>
        )}
      </div>

      {/* TITLE */}
      <h3 className="text-[#EFBB6F] text-xl leading-snug">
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

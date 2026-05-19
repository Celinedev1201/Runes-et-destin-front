export default function CardDrawDaily() {
  return (
    <article className="w-65 rounded-2xl border border-[#EFBB6F]/60 bg-[#070F24]/75 px-6! py-6! text-center text-white shadow-lg backdrop-blur-sm">
      
      {/* TITRE */}
      <h2 className="mb-6 font-serif text-lg uppercase tracking-wide text-[#F2C76F]">
        Tirage du jour
      </h2>

      {/* RUNES */}
      <div className="mb-6 flex justify-center gap-5">
        
        {/* PASSÉ */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFBB6F]/15 text-3xl text-[#EFBB6F]">
            ᛟ
          </div>
          <span className="text-[10px] uppercase text-white">
            Passé
          </span>
        </div>

        {/* PRÉSENT */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFBB6F]/15 text-3xl text-[#EFBB6F]">
            ᚱ
          </div>
          <span className="text-[10px] uppercase text-white">
            Présent
          </span>
        </div>

        {/* FUTUR */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFBB6F]/15 text-3xl text-[#EFBB6F]">
            ᛋ
          </div>
          <span className="text-[10px] uppercase text-white">
            Futur
          </span>
        </div>

      </div>

      {/* TEXTE */}
      <p className="font-serif text-base italic leading-6 text-amber-100">
        Écoutez, ressentez, laissez les runes vous guider
      </p>

    </article>
  );
}
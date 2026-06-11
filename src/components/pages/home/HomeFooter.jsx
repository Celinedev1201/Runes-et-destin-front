import Separator from "../../deco/Separator";

export default function HomeFooter() {
  return (
    <footer className="relative z-50 bg-[#070F24]">
      <Separator />

      <div className="w-full bg-[#070F24]/70 text-center">
        <div className="flex flex-col items-center justify-center gap-3 py-4 text-sm text-[#EFBB6F] md:flex-row md:gap-10">
          <p>Authenticité & Sagesse</p>

          <span className="hidden text-[#EFBB6F]/60 md:block">|</span>

          <p>Tradition Celtique</p>

          <span className="hidden text-[#EFBB6F]/60 md:block">|</span>

          <p>Guidance Spirituelle</p>
        </div>

        <Separator />
      </div>
    </footer>
  );
}

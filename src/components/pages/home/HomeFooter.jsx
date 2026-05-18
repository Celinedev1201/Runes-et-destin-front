import Separator from "../../deco/Separator";

export default function HomeFooter() {
  return (
    <div className="absolute bottom-4! left-0 w-full z-20 hidden md:flex justify-center">
      <div className="w-full max-w-6xl px-6 lg:px-10 text-center">
        <Separator />

        <div className="flex items-center justify-center gap-10 py-2! text-[#EFBB6F] text-sm">
          <span>Authenticité & Sagesse</span>
          <span className="text-[#EFBB6F]/60">|</span>
          <span>Tradition Celtique</span>
          <span className="text-[#EFBB6F]/60">|</span>
          <span>Guidance Spirituelle</span>
        </div>

        <Separator />
      </div>
    </div>
  );
}
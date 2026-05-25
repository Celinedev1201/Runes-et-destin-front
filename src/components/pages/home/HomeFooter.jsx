import Separator from "../../deco/Separator";

export default function HomeFooter() {
  return (
    <div className="w-full text-center pt-6">
      <Separator />

      <div className="flex flex-col  md:flex-row items-center justify-center gap-3 md:gap-10 py-4 text-[#EFBB6F] text-sm">
        
        <span>Authenticité & Sagesse</span>

        <span className="hidden md:block text-[#EFBB6F]/60">
          |
        </span>

        <span>Tradition Celtique</span>

        <span className="hidden md:block text-[#EFBB6F]/60">
          |
        </span>

        <span>Guidance Spirituelle</span>
      </div>

      <Separator />
    </div>
  );
}
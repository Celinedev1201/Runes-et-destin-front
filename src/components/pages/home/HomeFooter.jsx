import Separator from "../../deco/Separator";

export default function HomeFooter() {
  return (
    <>
     <Separator />
    <div className="w-full text-center bg-[#070F24]/70">
     

      <div className="flex flex-col  md:flex-row items-center justify-center gap-3 md:gap-10 py-4 text-[#EFBB6F] text-sm">
        
        <p>Authenticité & Sagesse</p>

        <span className="hidden md:block text-[#EFBB6F]/60">
          |
        </span>

        <p>Tradition Celtique</p>

        <span className="hidden md:block text-[#EFBB6F]/60">
          |
        </span>

        <p>Guidance Spirituelle</p>
      </div>

      <Separator />
    </div>
    </>
  );
}
import Separateur from "../deco/Separateur";
import LogoImg from "../deco/LogoImg";
import ButtonsNav from "./ButtonsNav";

export default function NavMobile() {
  return (
    <div className="relative w-full mx-auto bg-[#070F24] h-13 flex items-center justify-between px-4! lg:hidden">
      <LogoImg />
      <ButtonsNav />

      <div className="absolute bottom-0 left-0 w-full">
        <Separateur />
      </div>
    </div>
  );
}
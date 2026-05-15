import MenuNav from "./MenuNav";
import LogoNav from "../deco/LogoText";
import Separateur from "../deco/Separateur";
import LogoText from "../deco/LogoText";
import ButtonsNav from "./ButtonsNav";

export default function NavWeb() {
  return (
    <div className="hidden lg:flex absolute top-0 left-0 z-50 w-full bg-[#070F24]/90 h-16 items-center justify-between px-4!">
      <LogoText />
      <MenuNav />
      <ButtonsNav />

      <div className="absolute bottom-0 left-0 w-full">
        <Separateur />
      </div>
    </div>
  );
}

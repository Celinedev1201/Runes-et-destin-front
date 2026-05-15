import MenuNav from "./MenuNav";
import LogoNav from "../deco/LogoText";
import Separateur from "../deco/Separateur";
import LogoText from "../deco/LogoText";
import ButtonsNav from "./ButtonsNav";

export default function NavWeb() {
  return (
    <>
      <div className="hidden lg:flex w-full bg-[#070F24]/90 h-20 items-center justify-between px-4!">
        <LogoText />
        <MenuNav />

        <ButtonsNav />
      </div>
    </>
  );
}

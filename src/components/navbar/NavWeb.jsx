import MenuNav from "./MenuNav";
import Separator from "../deco/Separator";
import LogoText from "../deco/LogoText";
import ButtonsNavWeb from "./ButtonsNavWeb";

export default function NavWeb() {
  return (
    <div className="hidden lg:flex absolute top-0 left-0 z-50 w-full bg-[#070F24]/75 h-16 items-center justify-between px-4">
      <LogoText />
      <MenuNav />
      <ButtonsNavWeb />

      <div className="absolute bottom-0 left-0 w-full">
        <Separator />
      </div>
    </div>
  );
}

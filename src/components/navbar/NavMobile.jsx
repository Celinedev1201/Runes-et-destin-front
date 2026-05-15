import Separateur from "../deco/Separateur";
import LogoImg from "../deco/LogoImg";
import ButtonsNav from "./ButtonsNav";

export default function NavMobile() {
  return (
    <>
      <div className="w-full mx-auto bg-[#070F24] h-13 flex items-center justify-between px-4! lg:hidden">
        <LogoImg />
        <ButtonsNav />
      </div>
    </>
  );
}

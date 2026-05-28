import { useState } from "react";
import Separator from "../deco/Separator";
import LogoImg from "../deco/LogoImg";
import ButtonsNavMobile from "./ButtonsNavMobile";
import MenuNav from "./MenuNav";
export default function NavMobile() {
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <div className="relative w-full mx-auto bg-[#070F24] h-13 flex items-center justify-between px-4 lg:hidden">
      {" "}
      <LogoImg />{" "}
      <ButtonsNavMobile openMenu={openMenu} setOpenMenu={setOpenMenu} />{" "}
      {openMenu && (
        <div className="absolute top-full right-0 w-full h-screen bg-[#070F24]/95 px-6 py-10 z-50">
          {" "}
          <MenuNav closeMenu={() => setOpenMenu(false)} />{" "}
        </div>
      )}{" "}
      <div className="absolute bottom-0 left-0 w-full">
        {" "}
        <Separator />{" "}
      </div>{" "}
    </div>
  );
}

import { useState } from "react";
import Separator from "../deco/Separator";
import LogoImg from "../deco/LogoImg";
import ButtonsNavMobile from "./ButtonsNavMobile";
import MenuNav from "./MenuNav";

export default function NavMobile() {
  const [openMenu, setOpenMenu] = useState(false);
  const menuId = "navigation-mobile";

  return (
    <div className="relative z-50 mx-auto flex h-13 w-full items-center justify-between bg-[#070F24] px-4 lg:hidden">
      <LogoImg />

      <ButtonsNavMobile
        menuId={menuId}
        openMenu={openMenu}
        setOpenMenu={setOpenMenu}
      />

      {openMenu && (
        <div
          id={menuId}
          className="absolute top-full right-0 z-50 h-screen w-full bg-[#070F24]/95 px-6 py-10"
        >
          <MenuNav closeMenu={() => setOpenMenu(false)} />
        </div>
      )}

      <div className="absolute bottom-0 left-0 w-full">
        <Separator />
      </div>
    </div>
  );
}

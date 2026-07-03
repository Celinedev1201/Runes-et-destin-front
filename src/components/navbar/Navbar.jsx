import NavMobile from "./NavMobile";
import NavWeb from "./NavWeb";

export default function Navbar() {
  return (
    <>
      <a
        href="#contenu-principal"
        className="sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:not-sr-only focus:rounded-md focus:bg-[#EFBB6F] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#070F24]"
      >
        Aller au contenu principal
      </a>
      <header className="w-full">
      <NavMobile />
      <NavWeb />
      </header>
    </>
  );
}
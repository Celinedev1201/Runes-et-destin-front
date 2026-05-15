import NavMobile from "./NavMobile";
import NavWeb from "./NavWeb";
import Separateur from "../deco/Separateur";

export default function Navbar() {
  return (
    <>
    <header className="w-full">
      <NavMobile />
      <NavWeb />
      <Separateur />
      </header>
    </>
  );
}
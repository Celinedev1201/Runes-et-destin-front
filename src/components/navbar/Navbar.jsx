import NavMobile from "./NavMobile";
import NavWeb from "./NavWeb";

export default function Navbar() {
  return (
    <>
    <header className="w-full">
      <NavMobile />
      <NavWeb />
      </header>
    </>
  );
}
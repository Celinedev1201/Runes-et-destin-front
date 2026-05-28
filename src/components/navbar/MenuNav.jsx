import { Link, useLocation } from "react-router";

export default function MenuNav() {
  const location = useLocation();

  const linkClass = (path) => {
    const isActive = location.pathname === path;

    return `transition-colors ${
      isActive
        ? "text-[#EFBB6F] underline underline-offset-4"
        : "text-amber-50 hover:text-[#EFBB6F] active:text-[#CF9752]"
    }`;
  };

  return (
       <div
      className=" text-white flex flex-col lg:flex-row items-center justify-center lg:justify-center h-full lg:h-auto w-full lg:w-auto gap-15 lg:gap-6 ">
      <Link to="/" className={linkClass("/")}><h6>Accueil</h6></Link>
      <Link to="/tirage-gratuit" className={linkClass("/tirage-gratuit")}>
        <h6>Tirage gratuit</h6>
      </Link>
      <Link to="/tirages-premium" className={linkClass("/tirages-premium")}>
        <h6>Tirages prémiums</h6>
      </Link>
      <Link to="/glossaire-des-runes" className={linkClass("/glossaire-des-runes")}>
        <h6>Glossaire des Runes</h6>
      </Link>
      <Link to="/a-propos" className={linkClass("/a-propos")}>
        <h6>A propos</h6>
      </Link>
    </div>
  );
}

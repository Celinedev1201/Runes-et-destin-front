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
      <h6>Tirage gratuit</h6>
      <h6>Tirages prémiums</h6>
      <h6>Thème runique</h6>
      <h6>Runes</h6>
      <h6>Rituels</h6>
      <h6>A propos</h6>
    </div>
  );
}

import { Link, useLocation } from "react-router";

export default function MenuNav({ closeMenu = () => {} }) {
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
    <div className="flex h-full w-full flex-col items-center justify-center gap-15 text-white lg:h-auto lg:w-auto lg:flex-row lg:justify-center lg:gap-6">
      <Link to="/" className={linkClass("/")} onClick={closeMenu}>
        <h6>Accueil</h6>
      </Link>

      <Link
        to="/tirage-gratuit"
        className={linkClass("/tirage-gratuit")}
        onClick={closeMenu}
      >
        <h6>Tirage gratuit</h6>
      </Link>

      <Link
        to="/tirages-premium"
        className={linkClass("/tirages-premium")}
        onClick={closeMenu}
      >
        <h6>Tirages prémiums</h6>
      </Link>

      <Link
        to="/glossaire-des-runes"
        className={linkClass("/glossaire-des-runes")}
        onClick={closeMenu}
      >
        <h6>Glossaire des Runes</h6>
      </Link>

      <Link
        to="/a-propos"
        className={linkClass("/a-propos")}
        onClick={closeMenu}
      >
        <h6>A propos</h6>
      </Link>
    </div>
  );
}

import { Link, useLocation } from "react-router";

export default function MenuNav({ closeMenu = () => {} }) {
  const location = useLocation();

  const linkClass = (path) => {
    const isActive = location.pathname === path;

    return `transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
      isActive
        ? "text-[#EFBB6F] underline underline-offset-4"
        : "text-amber-50 hover:text-[#EFBB6F] active:text-[#CF9752]"
    }`;
  };

  return (
    <nav aria-label="Navigation principale" className="flex h-full w-full flex-col items-center justify-center gap-15 text-white lg:h-auto lg:w-auto lg:flex-row lg:justify-center lg:gap-6">
      <Link
        to="/"
        aria-current={location.pathname === "/" ? "page" : undefined}
        className={linkClass("/")}
        onClick={closeMenu}
      >
        <h6>Accueil</h6>
      </Link>

      <Link
        to="/tirage-gratuit"
        aria-current={location.pathname === "/tirage-gratuit" ? "page" : undefined}
        className={linkClass("/tirage-gratuit")}
        onClick={closeMenu}
      >
        <h6>Tirage gratuit</h6>
      </Link>

      <Link
        to="/tirages-premium"
        aria-current={location.pathname === "/tirages-premium" ? "page" : undefined}
        className={linkClass("/tirages-premium")}
        onClick={closeMenu}
      >
        <h6>Tirages prémiums</h6>
      </Link>

      <Link
        to="/glossaire-des-runes"
        aria-current={location.pathname === "/glossaire-des-runes" ? "page" : undefined}
        className={linkClass("/glossaire-des-runes")}
        onClick={closeMenu}
      >
        <h6>Glossaire des Runes</h6>
      </Link>

      <Link
        to="/a-propos"
        aria-current={location.pathname === "/a-propos" ? "page" : undefined}
        className={linkClass("/a-propos")}
        onClick={closeMenu}
      >
        <h6>A propos</h6>
      </Link>
    </nav>
  );
}

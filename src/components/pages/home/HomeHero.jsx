import { Link } from "react-router";

import CardDrawDaily from "../../deco/CardDrawDaily";
import Separator from "../../deco/Separator";

const membre = false;

export default function HomeHero() {
  return (
    <div className="mb-3 flex w-full flex-col items-center justify-between gap-10 lg:flex-row">
      <div className="flex w-full max-w-xl flex-col items-center justify-center text-center lg:items-start lg:text-left">
        <h1 className="font-serif text-4xl leading-tight text-white uppercase md:text-5xl lg:text-6xl">
          Découvrez <br />
          les messages <br />
          <span className="italic text-[#EFBB6F]">du destin</span>
        </h1>

        <p className="mt-4 max-w-md text-sm text-white/85 md:text-base">
          Les runes murmurent ce que l’avenir cherche à vous révéler.
        </p>

        <div className="mt-6 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
          <Link
            to={membre ? "/tirage-gratuit" : "/connexion"}
            className="
              inline-flex min-h-12 min-w-12 items-center justify-center
              rounded-[15px] border border-[#CF9752]
              bg-[linear-gradient(to_right,#FBCC8D,#D2A167)]
              px-6 py-3 font-medium text-[#070F24]
              transition-all duration-200
              hover:bg-[linear-gradient(to_right,#FFFFFF,#F6F0E8)]
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-[#EFBB6F] focus-visible:ring-offset-2
              focus-visible:ring-offset-[#070F24]
            "
          >
            Faire un tirage gratuit
          </Link>

          <Link
            to="/glossaire-des-runes"
            className="
              inline-flex min-h-12 min-w-12 items-center justify-center
              rounded-[15px] border border-[#CF9752]
              bg-[#070F24] px-6 py-3 font-medium text-white
              transition-all duration-200
              hover:bg-white hover:text-[#070F24]
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-[#EFBB6F] focus-visible:ring-offset-2
              focus-visible:ring-offset-[#070F24]
            "
          >
            Découvrir les runes
          </Link>
        </div>

        <div className="mt-6 w-full lg:hidden">
          <Separator />
        </div>
      </div>

      <div className="flex w-full justify-center lg:w-auto">
        <CardDrawDaily />
      </div>

      <div className="mb-6 w-full lg:hidden">
        <Separator />
      </div>
    </div>
  );
}

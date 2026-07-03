import { Link } from "react-router";

import ButtonGold from "../../buttons/ButtonGold";
import ButtonBlue from "../../buttons/ButtonBlue";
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

        <div className="mt-6 flex flex-col gap-4 sm:flex-row">
          <Link to={membre ? "/tirage-gratuit" : "/connexion"}>
            <ButtonGold text="Faire un tirage gratuit" />
          </Link>

          <Link to="/glossaire-des-runes">
            <ButtonBlue text="Découvrir les runes" />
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

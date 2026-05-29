import { Link} from "react-router";

const membre = false;

import ButtonGold from "../../buttons/ButtonGold";
import ButtonBlue from "../../buttons/ButtonBlue";
import CardDrawDaily from "../../deco/CardDrawDaily";
import Separator from "../../deco/Separator";  

export default function HomeHero() {
  return (
    <div className="flex flex-col lg:flex-row w-full items-center justify-between gap-10 mb-3">
      <div className="max-w-xl w-full flex items-center lg:items-start justify-center flex-col text-center lg:text-left">
        <h1 className="font-serif text-white text-4xl md:text-5xl lg:text-6xl leading-tight uppercase">
          Découvrez <br />
          les messages <br />
          <span className="italic text-[#EFBB6F]">du destin</span>
        </h1>

        <p className="mt-4 text-white/85 max-w-md text-sm md:text-base">
          Les runes murmurent ce que l’avenir cherche à vous révéler.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <Link to={membre ? "/tirage-gratuit" : "/connexion"}>
            <ButtonGold text="Faire un tirage gratuit" />
          </Link>

          <Link to="/glossaire-des-runes" >
            <ButtonBlue text="Découvrir les runes" />
          </Link>
        </div>
        <div className = "w-full mt-6 lg:hidden ">
          <Separator />
        </div>
      </div>

      <div className="w-full lg:w-auto flex justify-center">
        <CardDrawDaily />
      </div>
       <div className = "w-full mb-6 lg:hidden ">
          <Separator />
        </div>
    </div>
  );
}
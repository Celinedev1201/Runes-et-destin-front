import HomeCard from "../../deco/HomeCard";
import runes1 from "../../../assets/critical/runes_1.svg";
import runes2 from "../../../assets/critical/runes_2.svg";
import roueRunique from "../../../assets/critical/roue_runique.svg";
import book from "../../../assets/critical/book.svg";
import chaudron from "../../../assets/critical/chaudron.svg";

export default function HomeCards() {
  return (
    <div className="w-full max-w-350 mx-auto">
      <div className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 justify-items-center">
        <HomeCard
          icon={runes1}
          title="Tirage Gratuit"
          description="Obtenez 3 runes et leur interprétation immédiate"
        />

        <HomeCard
          icon={runes2}
          title="Tirages Premium"
          description="Tirages 5 & 13 runes approfondis"
        />

        <HomeCard
          icon={roueRunique}
          title="Thème Runique"
          description="Un tirage personnalisé selon votre situation"
        />

        <HomeCard
          icon={book}
          title="Répertoire des Runes"
          description="Explorez la signification des 24 runes celtes"
        />

        <HomeCard
          icon={chaudron}
          title="Rituels & PDF"
          description="Rituels, protections et guides magiques"
        />
      </div>
    </div>
  );
}

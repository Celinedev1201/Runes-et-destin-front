import HomeCard from "../../deco/HomeCard";

export default function HomeCards() {
  return (
    <div className="w-full max-w-350 mx-auto">
      <div className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 justify-items-center">
        <HomeCard
          icon="../src/assets/images/runes_1.svg"
          title="Tirage Gratuit"
          description="Obtenez 3 runes et leur interprétation immédiate"
        />

        <HomeCard
          icon="../src/assets/images/runes_2.svg"
          title="Tirages Premium"
          description="Tirages 5 & 13 runes approfondis"
        />

        <HomeCard
          icon="../src/assets/images/roue_runique.svg"
          title="Thème Runique"
          description="Un tirage personnalisé selon votre situation"
        />

        <HomeCard
          icon="../src/assets/images/book.svg"
          title="Répertoire des Runes"
          description="Explorez la signification des 24 runes celtes"
        />

        <HomeCard
          icon="../src/assets/images/chaudron.svg"
          title="Rituels & PDF"
          description="Rituels, protections et guides magiques"
        />
      </div>
    </div>
  );
}
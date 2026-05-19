import HomeCard from "../../deco/HomeCard";

export default function HomeCards() {
  return (
    <div className="hidden md:grid w-full grid-cols-2 lg:grid-cols-5 gap-4">
      <HomeCard
        icon="☼"
        title="Tirage Gratuit"
        text="Obtenez 3 runes et leur interprétation immédiate"
      />

      <HomeCard
        icon="ᚱ"
        title="Tirages Premium"
        text="Tirages 5 & 13 runes approfondis"
      />

      <HomeCard
        icon="☽"
        title="Thème Runique"
        text="Un tirage personnalisé selon votre situation"
      />

      <HomeCard
        icon="✦"
        title="Répertoire"
        text="Explorez la signification des 24 runes celtes"
      />

      <HomeCard
        icon="☷"
        title="Rituels & PDF"
        text="Rituels, protections et guides magiques"
      />
    </div>
  );
}
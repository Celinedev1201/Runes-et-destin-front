import HomeCard from "../../deco/HomeCard";
import ButtonGold from "../../buttons/ButtonGold";
import ButtonBlue from "../../buttons/ButtonBlue";

export default function HomeHero() {
  return (
    <>
      {/* TEXTE HERO */}
      <div className="absolute inset-0 z-10 flex items-start pt-28! lg:pt-30!">
        <div className="w-full max-w-6xl mx-auto px-6! lg:px-10!">
          <div className="max-w-xl">
            <h1 className="font-serif text-white text-4xl md:text-5xl lg:text-6xl leading-tight uppercase">
              Découvrez <br />
              les messages <br />
              <span className="italic text-[#EFBB6F]">du destin</span>
            </h1>

            <p className="mt-4 text-white/85 max-w-md text-sm md:text-base">
              Les runes murmurent ce que l’avenir cherche à vous révéler.
            </p>

            <div className="mt-6! flex flex-col sm:flex-row gap-4">
              <ButtonGold text="Faire un tirage gratuit" />
              <ButtonBlue text="Découvrir les runes" />
            </div>
          </div>
        </div>
      </div>

      {/* TIRAGE DU JOUR */}
      <div className="hidden lg:block absolute right-12 top-[45%] -translate-y-1/2 z-20">
        <HomeCard
          icon="ᚱ"
          title="Tirage du jour"
          text="Écoutez, ressentez, laissez les runes vous guider…"
        />
      </div>

      {/* CARTES BAS SUR L'IMAGE */}
      <div className="absolute bottom-10 left-0 right-0 z-20 hidden md:flex justify-center">
  <div className="w-full max-w-7xl px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-5 gap-auto">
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
      </div>
    </>
  );
}
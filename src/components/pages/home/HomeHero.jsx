import HomeCard from "../../deco/HomeCard";
import ButtonGold from "../../buttons/ButtonGold";
import ButtonBlue from "../../buttons/ButtonBlue";

export default function HomeHero() {
  return (
    <>
       
       {/* CONTENU */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="w-full max-w-6xl mx-auto px-6! lg:px-10 pt-10 lg:pt-20">
            <div className="max-w-xl">
              <h1 className="font-serif text-white text-4xl md:text-5xl lg:text-6xl leading-tight">
                Découvrez <br />
                les messages <br />
                <span className="italic text-[#EFBB6F]">du destin</span>
              </h1>

              <p className="mt-6 text-white/85 max-w-md text-sm md:text-base">
                Les runes murmurent ce que l’avenir cherche à vous révéler.
              </p>

              <div className="mt-8! flex flex-col sm:flex-row gap-4">
                <ButtonGold text="Faire un tirage gratuit" />
                <ButtonBlue text="Découvrir les runes" />
              </div>
            </div>
          </div>
        </div>


                {/* TIRAGE DU JOUR */}
        <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 z-20">
          <HomeCard
            icon="ᚱ"
            title="Tirage du jour"
            text="Écoutez, ressentez, laissez les runes vous guider…"
          />
        </div>
    </>
    );
}    
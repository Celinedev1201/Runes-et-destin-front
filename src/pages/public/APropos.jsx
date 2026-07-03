import { Helmet } from "react-helmet-async";
import fondAPropos from "../../assets/optimized/fond_Apropos-1600w.jpg";
import ResponsiveBackgroundImage from "../../components/deco/ResponsiveBackgroundImage";
export default function APropos() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#070F24] pt-24">
      <Helmet>
        <title>À propos - Runes et Destin</title>
        <meta
          name="description"
          content="Découvrez EVA, l’association derrière Runes et Destin, sa mission, ses valeurs et son approche symbolique des runes nordiques."
        />
      </Helmet>
      <div className="absolute inset-0">
        <ResponsiveBackgroundImage
          mobileSrc="/assets/fond_Apropos-900w.jpg"
          desktopSrc={fondAPropos}
          alt="Fond à propos"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="absolute inset-0 bg-[#070F24]/50" />

      <div className="relative z-10 flex min-h-[70vh] w-full items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm text-center sm:max-w-md md:max-w-xl lg:text-left">
          <h2 className="text-3xl uppercase text-white sm:text-4xl">
            À propos
          </h2>

          <h1 className="mt-4 font-serif text-5xl! leading-tight text-[#EFBB6F] sm:text-6xl! md:text-7xl lg:text-8xl">
            des runes
            <br />
            d&apos;Esothéos
          </h1>

          <p className="mx-auto mt-8 max-w-sm text-center text-lg leading-8 text-white/90 sm:max-w-md lg:mx-0 lg:text-left">
            Esothéos est une vitrine gérée par EVA - Association loi 1901. Son
            but est de former et transmettre la culture ésotérique via son site
            principal et ses sites annexes.
          </p>
        </div>
      </div>
    </section>
  );
}

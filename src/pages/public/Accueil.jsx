import HomeVideo from "../../components/pages/home/HomeVideo";
import HomeHero from "../../components/pages/home/HomeHero";
import HomeCards from "../../components/pages/home/HomeCards";
import { Helmet } from "react-helmet-async";
import heroMobileImage600 from "../../assets/optimized/image_mobile-600w.jpg";
import heroMobileImage900 from "../../assets/optimized/image_mobile-900w.jpg";

export default function Accueil() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#070F24]">
      <Helmet>
        <title>Accueil - Runes et Destin</title>

        <meta
          name="description"
          content="Découvrez la sagesse des runes nordiques à travers des tirages en ligne, des interprétations détaillées et une guidance symbolique personnalisée."
        />
        <link
          rel="preload"
          as="image"
          href={heroMobileImage600}
          imagesrcSet={`${heroMobileImage600} 600w, ${heroMobileImage900} 900w`}
          imagesizes="100vw"
          fetchPriority="high"
          media="(max-width: 1023px)"
        />
      </Helmet>

      {/* Vidéo uniquement sur ordinateur */}
      <HomeVideo />

      {/* Filtre sur la vidéo ordinateur */}
      <div className="absolute inset-0 hidden bg-[#070F24]/35 lg:block" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 pb-8 lg:px-0 lg:pt-30">
          {/* Zone HomeHero mobile et tablette */}
          <div className="relative -mx-6 overflow-hidden px-6 pt-28 lg:mx-0 lg:overflow-visible lg:px-0 lg:pt-0">
            {/* Image mobile et tablette */}
            <div className="absolute inset-0 lg:hidden">
              <img
                src={heroMobileImage600}
                srcSet={`${heroMobileImage600} 600w, ${heroMobileImage900} 900w`}
                sizes="100vw"
                alt=""
                aria-hidden="true"
                width="600"
                height="400"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-cover object-[68%_center] md:object-[62%_center]"
              />

              <div className="absolute inset-0 bg-[#070F24]/25" />
            </div>

            {/* Contenu du Hero */}
            <div className="relative z-10">
              <HomeHero />
            </div>
          </div>

          <HomeCards />
        </div>
      </div>
    </section>
  );
}

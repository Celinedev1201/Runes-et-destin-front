import HomeVideo from "../../components/pages/home/HomeVideo";
import HomeHero from "../../components/pages/home/HomeHero";
import HomeCards from "../../components/pages/home/HomeCards";
import HomeFooter from "../../components/pages/home/HomeFooter";

export default function Accueil() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-[#070F24]">
      <HomeVideo />

      <div className="absolute inset-0 bg-[#070F24]/35"></div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 pt-28 pb-8 lg:px-0 lg:pt-30">
          <HomeHero />
          <HomeCards />
        </div>

        <div className="w-full">
          <HomeFooter />
        </div>
      </div>
    </section>
  );
}

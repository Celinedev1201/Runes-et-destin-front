import HomeVideo from "../../components/pages/home/HomeVideo";
import HomeHero from "../../components/pages/home/HomeHero";
import HomeFooter from "../../components/pages/home/HomeFooter";

export default function Home() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#070F24]">
      <HomeVideo />

      <div className="absolute inset-0 bg-[#070F24]/35"></div>
   
      <HomeHero />
<HomeFooter />
    </section>
  );
}
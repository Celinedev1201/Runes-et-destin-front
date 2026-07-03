import ResponsiveBackgroundImage from "../../components/deco/ResponsiveBackgroundImage";
import fondPanier from "../../assets/optimized/fond_panier-1600w.jpg";

export default function Panier() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 block">
        <ResponsiveBackgroundImage
          mobileSrc="/assets/fond_panier-900w.jpg"
          desktopSrc={fondPanier}
          alt="Panier"
          className="h-full w-full object-cover object-middle"
        />
      </div>
    </main>
  );
}

import fondApropos from "../../assets/images/fond_Apropos.png";

export default function APropos() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#070F24] pt-24">
      <img
        src={fondApropos}
        alt="Fond à propos"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-[#070F24]/50" />

      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl items-center px-6">
        <div className="max-w-xl text-center lg:text-left">
          <h2 className="text-white uppercase">À propos</h2>

          <h1 className="mt-2 font-serif text-4xl text-[#EFBB6F] md:text-6xl">
            des runes d'Esothéos
          </h1>

          <p className="mt-6 leading-7 text-white/80">
            Esothéos est une vitrine gérée par EVA - Association loi 1901. Son
            but est de former et transmettre la culture ésotérique via son site
            principal et ses sites annexes.
          </p>
        </div>
      </div>
    </section>
  );
}

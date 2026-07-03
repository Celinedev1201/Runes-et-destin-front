import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getDailyDraw } from "../../services/DailyDrawService";
import Separator from "../../components/deco/Separator";
import { Helmet } from "react-helmet-async";
import fondGlossaire from "../../assets/optimized/fond_glossaire-1600w.jpg";
import ResponsiveBackgroundImage from "../../components/deco/ResponsiveBackgroundImage";

export default function TirageDuJour() {
  const [dailyDraw, setDailyDraw] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openCards, setOpenCards] = useState({});

  useEffect(() => {
    async function loadDailyDraw() {
      const response = await getDailyDraw();

      if (response.success) {
        setDailyDraw(response);
      }

      setLoading(false);
    }

    loadDailyDraw();
  }, []);

  function toggleCard(ordre) {
    setOpenCards((current) => ({
      ...current,
      [ordre]: !current[ordre],
    }));
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070F24] text-white">
        Chargement du tirage du jour...
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <Helmet>
        <title>Tirage du Jour - Runes et Destin</title>
        <meta
          name="description"
          content="Découvrez votre tirage du jour parmi les runes nordiques et explorez leurs significations."
        />
      </Helmet>
      <div className="fixed inset-0">
        <ResponsiveBackgroundImage
          mobileSrc="/assets/fond_glossaire-900w.jpg"
          desktopSrc={fondGlossaire}
          alt="Tirage du jour"
          className="h-full w-full object-cover object-top"
        />
      </div>

      <div className="fixed inset-0 bg-[#070F24]/90" />

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <Link
          to="/"
          className="mb-10 inline-block text-sm uppercase tracking-[0.25em] text-[#EFBB6F] transition hover:text-[#CF9752]"
        >
          Retour à l’accueil
        </Link>

        <div className="mb-16 text-center">
          <h1 className="font-serif text-4xl uppercase tracking-[0.15em] text-white md:text-6xl">
            Tirage du Jour
          </h1>

          <p className="mt-5 italic text-[#EFBB6F]">
            Passé, présent et futur révélés par les runes
          </p>

          <div className="mx-auto mt-8 max-w-md">
            <Separator />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {dailyDraw?.draw.map((item) => {
            const isOpen = openCards[item.ordre];

            return (
              <article
                key={item.ordre}
                className="rounded-2xl border border-[#EFBB6F]/30 bg-[#070F24]/75 p-8 text-center text-white shadow-xl backdrop-blur-sm"
              >
                <p className="mb-7 text-sm uppercase tracking-[0.3em] text-[#EFBB6F]">
                  {item.position}
                </p>

                <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full bg-[#EFBB6F]/15 text-6xl text-[#EFBB6F]">
                  <span
                    className={`inline-block ${
                      item.rune.etat === "renversee" ? "rotate-180" : ""
                    }`}
                  >
                    {item.rune.symbole}
                  </span>
                </div>

                <h2 className="font-serif text-3xl uppercase tracking-[0.18em] text-white">
                  {item.rune.nom}
                </h2>

                <p className="mt-4 text-xs uppercase tracking-[0.25em] text-[#EFBB6F]">
                  Aettir : {item.rune.aettir}
                </p>

                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/50">
                  Rune {item.rune.etat === "renversee" ? "renversée" : "droite"}
                </p>

                <div className="my-7 border-t border-[#EFBB6F]/20" />

                <p className="text-justify text-sm leading-7 text-gray-300">
                  {item.rune.description_courte}
                </p>

                <button
                  type="button"
                  onClick={() => toggleCard(item.ordre)}
                  className="mt-7 rounded-xl border border-[#EFBB6F]/40 px-5 py-2 text-sm uppercase tracking-[0.2em] text-[#EFBB6F] transition hover:border-[#EFBB6F] hover:bg-[#EFBB6F]/10"
                >
                  {isOpen ? "Refermer" : "Lire l’interprétation"}
                </button>

                {isOpen && (
                  <div className="mt-7 border-t border-[#EFBB6F]/20 pt-7">
                    <p className="whitespace-pre-line text-justify text-sm leading-7 text-gray-300">
                      {item.interpretation || item.rune.description_generale}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <p className="mt-14 text-center text-sm italic text-[#EFBB6F]">
          Ce tirage est renouvelé chaque jour à {dailyDraw?.renew_at}.
        </p>
      </section>
    </main>
  );
}

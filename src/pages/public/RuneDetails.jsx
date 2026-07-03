import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getRuneById } from "../../services/RuneService";
import RuneHeader from "../../components/glossaire/RuneHeader";
import RuneDescription from "../../components/glossaire/RuneDescription";
import RuneAccordion from "../../components/glossaire/RuneAccordion";
import { Helmet } from "react-helmet-async";
import fondGlossaire from "../../assets/optimized/fond_glossaire-1600w.jpg";
import ResponsiveBackgroundImage from "../../components/deco/ResponsiveBackgroundImage";

export default function RuneDetails() {
  const { id } = useParams();

  const [rune, setRune] = useState(null);
  const [interpretations, setInterpretations] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRune() {
      const response = await getRuneById(id);

      if (response.success) {
        setRune(response.rune);
        setInterpretations(response.interpretations);
      }

      setLoading(false);
    }

    loadRune();
  }, [id]);

  if (loading) {
    return (
      <>
        <Helmet>
          <title>Détails de la rune - Runes et Destin</title>
          <meta
            name="description"
            content="Découvrez les détails et les significations de la rune sélectionnée dans le glossaire des runes nordiques."
          />
        </Helmet>
        <main className="flex min-h-screen items-center justify-center bg-[#070F24] text-gray-300">
          Chargement de la rune...
        </main>
      </>
    );
  }

  if (!rune) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070F24] text-gray-300">
        Rune introuvable.
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <div className="fixed inset-0">
        <ResponsiveBackgroundImage
          mobileSrc="/assets/fond_glossaire-900w.jpg"
          desktopSrc={fondGlossaire}
          alt="Rune"
          className="h-full w-full object-cover object-top"
        />
      </div>

      <div className="fixed inset-0 bg-[#070F24]/90" />

      <section className="relative z-10 mx-auto max-w-4xl px-6 py-24">
        <Link
          to="/glossaire-des-runes"
          className="mb-12 inline-block text-sm uppercase tracking-[0.25em] text-[#EFBB6F] transition hover:text-[#CF9752]"
        >
          Retour au glossaire
        </Link>

        <RuneHeader
          symbole={rune.symbole}
          nom={rune.nom}
          aettir={rune.aettir}
          etat={rune.etat}
        />

        <RuneDescription description={rune.description_generale} />

        <RuneAccordion interpretations={interpretations} />
      </section>
    </main>
  );
}

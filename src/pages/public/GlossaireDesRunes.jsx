import { useEffect, useState } from "react";
import { getRunes, getRuneById } from "../../services/RuneService";
import GlossaireFilters from "../../components/glossaire/GlossaireFilters";
import RuneCard from "../../components/glossaire/RuneCard";
import { Helmet } from "react-helmet-async";
import fondGlossaire from "../../assets/optimized/fond_glossaire-1600w.jpg";
import ResponsiveBackgroundImage from "../../components/deco/ResponsiveBackgroundImage";

const runesPerPage = 9;

export default function GlossaireDesRunes() {
  const [runes, setRunes] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [selectedAettir, setSelectedAettir] = useState("");
  const [selectedDomaine, setSelectedDomaine] = useState("");
  const [searchBienfaits, setSearchBienfaits] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const domaines = [
    "generale",
    "amour",
    "travail",
    "finances",
    "sante",
    "spiritualite",
  ];

  useEffect(() => {
    async function loadRunes() {
      const response = await getRunes();

      if (!response.success) {
        setLoading(false);
        return;
      }

      const runesWithInterpretations = await Promise.all(
        response.runes.map(async (rune) => {
          const detailResponse = await getRuneById(rune.id);

          return {
            ...rune,
            interpretations: detailResponse.success
              ? detailResponse.interpretations
              : {},
          };
        }),
      );

      setRunes(runesWithInterpretations);
      setLoading(false);
    }

    loadRunes();
  }, []);

  const aettirs = [...new Set(runes.map((rune) => rune.aettir))];

  const filteredRunes = runes.filter((rune) => {
    const nameMatch = rune.nom.toLowerCase().includes(searchName.toLowerCase());
    const aettirMatch = selectedAettir === "" || rune.aettir === selectedAettir;

    const domaineMatch =
      selectedDomaine === "" ||
      Object.keys(rune.interpretations).some((key) =>
        key.includes(`_${selectedDomaine}_`),
      );

    const bienfaitsText = [
      rune.description_courte,
      rune.description_generale,
      ...Object.values(rune.interpretations),
    ]
      .join(" ")
      .toLowerCase();

    const bienfaitsMatch =
      searchBienfaits === "" ||
      bienfaitsText.includes(searchBienfaits.toLowerCase());

    return nameMatch && aettirMatch && domaineMatch && bienfaitsMatch;
  });

  const totalPages = Math.ceil(filteredRunes.length / runesPerPage);
  const startIndex = (currentPage - 1) * runesPerPage;
  const paginatedRunes = filteredRunes.slice(
    startIndex,
    startIndex + runesPerPage,
  );

  return (
    <main className="relative min-h-screen overflow-hidden">
      <Helmet>
        <title>Glossaire des Runes - Runes et Destin</title>
        <meta
          name="description"
          content="Explorez le glossaire des runes nordiques, découvrez leurs significations, interprétations et bienfaits selon leur aettir et domaine."
        />
      </Helmet>
      <div className="fixed inset-0">
        <ResponsiveBackgroundImage
          mobileSrc="/assets/fond_glossaire-900w.jpg"
          desktopSrc={fondGlossaire}
          alt="Glossaire des runes"
          className="h-full w-full object-cover object-top"
        />
      </div>

      <div className="fixed inset-0 bg-[#070F24]/85" />

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <h1 className="mb-4 text-center text-4xl! font-bold text-[#EFBB6F] md:text-5xl">
          Glossaire des Runes
        </h1>

        <p className="mx-auto mb-10 max-w-3xl text-center text-gray-300">
          Explorez les runes selon leur nom, leur aettir, leur domaine
          d’interprétation ou les bienfaits recherchés.
        </p>

        <GlossaireFilters
          searchName={searchName}
          setSearchName={(value) => {
            setSearchName(value);
            setCurrentPage(1);
          }}
          selectedAettir={selectedAettir}
          setSelectedAettir={(value) => {
            setSelectedAettir(value);
            setCurrentPage(1);
          }}
          selectedDomaine={selectedDomaine}
          setSelectedDomaine={(value) => {
            setSelectedDomaine(value);
            setCurrentPage(1);
          }}
          searchBienfaits={searchBienfaits}
          setSearchBienfaits={(value) => {
            setSearchBienfaits(value);
            setCurrentPage(1);
          }}
          aettirs={aettirs}
          domaines={domaines}
        />

        {loading && (
          <p className="text-center text-gray-300">Chargement des runes...</p>
        )}

        {!loading && filteredRunes.length === 0 && (
          <p className="text-center text-gray-300">
            Aucune rune ne correspond à votre recherche.
          </p>
        )}

        {!loading && filteredRunes.length > 0 && (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {paginatedRunes.map((rune) => (
                <RuneCard key={rune.id} rune={rune} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((page) => Math.max(page - 1, 1))
                  }
                  className="rounded-xl border border-[#EFBB6F]/40 px-4 py-2 text-sm font-semibold text-[#EFBB6F] transition hover:border-[#EFBB6F] hover:bg-[#EFBB6F]/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Précédent
                </button>

                <p className="rounded-xl border border-white/10 bg-[#070F24]/70 px-4 py-2 text-sm text-white/70">
                  Page {currentPage} / {totalPages}
                </p>

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((page) => Math.min(page + 1, totalPages))
                  }
                  className="rounded-xl border border-[#EFBB6F]/40 px-4 py-2 text-sm font-semibold text-[#EFBB6F] transition hover:border-[#EFBB6F] hover:bg-[#EFBB6F]/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Suivant
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

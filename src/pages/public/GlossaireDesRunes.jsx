import { useEffect, useState } from "react";
import { getRunes, getRuneById } from "../../services/RuneService";
import fondGlossaire from "/public/images/fond_glossaire.png";
import GlossaireFilters from "../../components/glossaire/GlossaireFilters";
import RuneCard from "../../components/glossaire/RuneCard";

export default function GlossaireDesRunes() {
  const [runes, setRunes] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [selectedAettir, setSelectedAettir] = useState("");
  const [selectedDomaine, setSelectedDomaine] = useState("");
  const [searchBienfaits, setSearchBienfaits] = useState("");
  const [loading, setLoading] = useState(true);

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

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="fixed inset-0">
        <img
          src={fondGlossaire}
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
          setSearchName={setSearchName}
          selectedAettir={selectedAettir}
          setSelectedAettir={setSelectedAettir}
          selectedDomaine={selectedDomaine}
          setSelectedDomaine={setSelectedDomaine}
          searchBienfaits={searchBienfaits}
          setSearchBienfaits={setSearchBienfaits}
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

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredRunes.map((rune) => (
            <RuneCard key={rune.id} rune={rune} />
          ))}
        </div>
      </section>
    </main>
  );
}

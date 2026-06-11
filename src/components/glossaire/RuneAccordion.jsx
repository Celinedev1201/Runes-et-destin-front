import { useState } from "react";

const DOMAINES = [
  "generale",
  "amour",
  "travail",
  "finances",
  "sante",
  "spiritualite",
];

const ROLES = [
  "origine",
  "passe",
  "present",
  "obstacle",
  "aide",
  "conseil",
  "futur",
  "synthese",
];

const ETATS = ["droite", "renversee"];

function formatLabel(text) {
  return text
    .replace("generale", "générale")
    .replace("sante", "santé")
    .replace("spiritualite", "spiritualité")
    .replace("passe", "passé")
    .replace("renversee", "renversée");
}

export default function RuneAccordion({ interpretations }) {
  const [openDomaine, setOpenDomaine] = useState("generale");

  function getInterpretation(etat, domaine, role) {
    const key = `${etat}_${domaine}_${role}`;

    return interpretations[key] || "";
  }

  function hasDomaineContent(domaine) {
    return ETATS.some((etat) =>
      ROLES.some((role) => getInterpretation(etat, domaine, role) !== ""),
    );
  }

  return (
    <section>
      <h2 className="mb-8 break-words font-serif text-3xl! leading-tight uppercase tracking-[0.05em] text-[#EFBB6F] sm:text-4xl! sm:tracking-[0.12em]">
        Interprétations
      </h2>

      <div className="border-t border-[#EFBB6F]/20">
        {DOMAINES.filter(hasDomaineContent).map((domaine) => {
          const isOpen = openDomaine === domaine;

          return (
            <div key={domaine} className="border-b border-[#EFBB6F]/20">
              <button
                type="button"
                onClick={() => setOpenDomaine(isOpen ? "" : domaine)}
                className="flex w-full items-start justify-between gap-4 py-6 text-left"
              >
                <span className="min-w-0 flex-1 break-words text-sm uppercase tracking-[0.12em] text-[#EFBB6F] sm:tracking-[0.3em]">
                  {formatLabel(domaine)}
                </span>

                <span className="shrink-0 text-xl text-[#EFBB6F]">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="pb-10">
                  {ETATS.map((etat) => {
                    const rolesWithContent = ROLES.filter(
                      (role) => getInterpretation(etat, domaine, role) !== "",
                    );

                    if (rolesWithContent.length === 0) {
                      return null;
                    }

                    return (
                      <div key={etat} className="mb-10 last:mb-0">
                        <h3 className="mb-6 break-words text-sm uppercase tracking-[0.12em] text-white sm:tracking-[0.25em]">
                          Rune {formatLabel(etat)}
                        </h3>

                        <div className="space-y-6">
                          {rolesWithContent.map((role) => (
                            <div
                              key={role}
                              className="border-l border-[#EFBB6F]/30 pl-5"
                            >
                              <h4 className="mb-2 break-words text-sm uppercase tracking-[0.12em] text-[#EFBB6F] sm:tracking-[0.2em]">
                                {formatLabel(role)}
                              </h4>

                              <p className="break-words leading-8 text-gray-300">
                                {getInterpretation(etat, domaine, role)}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

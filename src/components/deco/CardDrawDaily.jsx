import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getDailyDraw } from "../../services/DailyDrawService";

export default function CardDrawDaily() {
  const [dailyDraw, setDailyDraw] = useState(null);

  useEffect(() => {
    async function loadDailyDraw() {
      const response = await getDailyDraw();

      if (response.success) {
        setDailyDraw(response.draw);
      }
    }

    loadDailyDraw();
  }, []);

  const positions = ["Passé", "Présent", "Futur"];

  return (
    <Link to="/tirage-du-jour">
      <article className="w-65 rounded-2xl border border-[#EFBB6F]/60 bg-[#070F24]/75 px-6 py-6 text-center text-white transition hover:border-[#EFBB6F] hover:bg-[#070F24]/90">
        <h2 className="mb-2 uppercase text-[#F2C76F]">Tirage du jour</h2>

        <div className="mb-6 flex justify-center gap-5">
          {positions.map((position, index) => {
            const item = dailyDraw?.[index];
            const rune = item?.rune;

            return (
              <div key={position} className="flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFBB6F]/15 text-3xl text-[#EFBB6F]">
                  <span
                    className={`inline-block ${
                      rune?.etat === "renversee" ? "rotate-180" : ""
                    }`}
                  >
                    {rune?.symbole || "ᛟ"}
                  </span>
                </div>

                <p className="uppercase text-white">{position}</p>
              </div>
            );
          })}
        </div>

        <p className="text-[#EFBB6F] italic">
          Écoutez, ressentez, laissez les runes vous guider
        </p>
      </article>
    </Link>
  );
}

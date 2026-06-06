const roles = [
  "origine",
  "passe",
  "present",
  "obstacle",
  "aide",
  "conseil",
  "futur",
  "synthese",
];

export default function RuneInterpretations({
  etat,
  category,
  interpretations,
  setInterpretations,
}) {
  const handleChange = (role, value) => {
    const key = `${etat}_${category}_${role}`;

    setInterpretations({
      ...interpretations,
      [key]: value,
    });
  };

  return (
    <div>
      <p className="mb-2 text-sm uppercase tracking-widest text-white/40">
        Rune {etat}
      </p>

      <h2 className="mb-6 font-serif text-4xl capitalize text-[#EFBB6F]">
        {category}
      </h2>

      <div className="space-y-4">
        {roles.map((role) => {
          const key = `${etat}_${category}_${role}`;

          return (
            <div key={role} className="flex flex-col gap-2">
              <label className="text-sm capitalize text-[#EFBB6F]">
                {role}
              </label>

              <textarea
                rows="3"
                value={interpretations[key] || ""}
                onChange={(event) => handleChange(role, event.target.value)}
                className="resize-none rounded-lg bg-[#0B1633] px-4 py-3 outline-none"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

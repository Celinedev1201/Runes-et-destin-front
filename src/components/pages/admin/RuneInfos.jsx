export default function RuneInfos({ rune, setRune }) {
  const handleChange = (event) => {
    const { name, value } = event.target;
    setRune({ ...rune, [name]: value });
  };

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Field label="Nom" name="nom" value={rune.nom} onChange={handleChange} />
      <Field
        label="Symbole Unicode"
        name="symbole"
        value={rune.symbole}
        onChange={handleChange}
      />

      <div className="flex flex-col gap-2 md:col-span-2">
        <label className="text-sm text-[#EFBB6F]">Aettir</label>
        <select
          name="aettir"
          value={rune.aettir}
          onChange={handleChange}
          className="rounded-lg bg-[#0B1633] px-4 py-3 outline-none"
        >
          <option value="">Choisir</option>
          <option value="Freyr">Freyr</option>
          <option value="Heimdall">Heimdall</option>
          <option value="Tyr">Tyr</option>
        </select>
      </div>

      <div className="flex flex-col gap-2 md:col-span-2">
        <label className="text-sm text-[#EFBB6F]">État de la rune</label>
        <select
          name="etat"
          value={rune.etat}
          onChange={handleChange}
          className="rounded-lg bg-[#0B1633] px-4 py-3 outline-none"
        >
          <option value="droite">Droite</option>
          <option value="renversee">Renversée</option>
        </select>
      </div>

      <Textarea
        label="Description courte"
        name="description_courte"
        value={rune.description_courte}
        onChange={handleChange}
      />

      <Textarea
        label="Description générale"
        name="description_generale"
        value={rune.description_generale}
        onChange={handleChange}
      />
    </div>
  );
}

function Field({ label, name, value, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-[#EFBB6F]">{label}</label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        className="rounded-lg bg-[#0B1633] px-4 py-3 outline-none"
      />
    </div>
  );
}

function Textarea({ label, name, value, onChange }) {
  return (
    <div className="flex flex-col gap-2 md:col-span-2">
      <label className="text-sm text-[#EFBB6F]">{label}</label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        rows="4"
        className="resize-none rounded-lg bg-[#0B1633] px-4 py-3 outline-none"
      />
    </div>
  );
}

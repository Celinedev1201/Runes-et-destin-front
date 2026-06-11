export default function RuneHeader({ symbole, nom, aettir }) {
  return (
    <header className="mb-16 text-center">
      <div className="mb-5 text-8xl leading-none text-[#EFBB6F]">{symbole}</div>

      <h1 className="font-serif text-5xl uppercase tracking-[0.15em] text-white md:text-6xl">
        {nom}
      </h1>

      <p className="mt-5 text-sm uppercase tracking-[0.25em] text-[#EFBB6F]">
        Aettir : {aettir}
      </p>
    </header>
  );
}

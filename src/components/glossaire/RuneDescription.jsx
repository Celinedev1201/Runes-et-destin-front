export default function RuneDescription({ description }) {
  return (
    <section className="mb-16">
      <h2 className="mb-6 font-serif text-3xl uppercase tracking-[0.12em] text-[#EFBB6F]">
        Description générale
      </h2>

      <p className="max-w-3xl text-lg leading-9 text-gray-200">{description}</p>
    </section>
  );
}

export default function RuneDescription({ description }) {
  return (
    <section className="mb-16">
      <h2 className="mb-6 break-words font-serif text-3xl! leading-tight uppercase tracking-[0.05em] text-[#EFBB6F] sm:text-4xl! sm:tracking-[0.12em]">
        Description générale
      </h2>

      <p className="max-w-3xl text-base leading-8 text-gray-200 sm:text-lg! sm:leading-9">
        {description}
      </p>
    </section>
  );
}

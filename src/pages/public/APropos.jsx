export default function APropos() {
  return (
    <>
      <div className="relativeblock absolute inset-0">
        <img
          src="../../../src/assets/images/fond_Apropos.png"
          alt="Hero"
          className="w-full h-125 object-cover object-middle"
        />
      </div>

      <div className="absolute flex flex-col lg:flex-row w-full items-center justify-between gap-10 pt-20 pl-15 mb-3">
        <div className="max-w-xl w-full flex items-center lg:items-start justify-center flex-col text-center lg:text-left">
          <h2 className=" text-white uppercase">A propos </h2>
          <h1 className=" text-[#EFBB6F]">des runes d'Esothéos</h1>
          <p className="text-white">
            Esothéos est une vitrine gérée par EVA - Association loi 1901 <br />
            Son but est de former et transmettre la culture ésotérique <br />
            via son site principal et ses sites annexes
          </p>
        </div>
      </div>
    </>
  );
}

import logoRunes from "../../assets/critical/logo_runes.svg";

export default function LogoText() {
  return (
    <div className="flex items-center gap-3">
      <img
        src={logoRunes}
        alt="Logo Runes"
        width="56"
        height="56"
        className="w-14"
      />
      <div className="leading-tight text-[#EFBB6F]">
        <h1 className="text-2xl! font-semibold">Les runes</h1>
        <h6 className="font-semibold">d'esotheos</h6>
      </div>
    </div>
  );
}

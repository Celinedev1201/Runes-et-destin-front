import { useNavigate } from "react-router";
import AdminButtonBlue from "../../buttons/AdminButtonBlue";

export default function DrawAdmin() {
  const navigate = useNavigate();

  return (
    <section className="rounded-2xl border border-[#EFBB6F]/20 bg-[#050B18]/80 p-6 shadow-xl">
      <h2 className="font-serif text-2xl text-[#EFBB6F]">
        Gestion des tirages
      </h2>

      <p className="mt-3 text-sm leading-6 text-white/60">
        Gérez les tirages gratuits, premium, leurs positions et leurs
        paramètres.
      </p>

      <div className="mt-6">
        <AdminButtonBlue
          text="Gérer les tirages"
          onClick={() => navigate("/admin/tirages")}
        />
      </div>
    </section>
  );
}

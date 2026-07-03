import RegisterForm from "../../components/forms/RegisterForm";
import { Helmet } from "react-helmet-async";
import fondInscription from "../../assets/optimized/fond_inscription-1600w.jpg";
export default function Inscription() {
  return (
    <>
      <Helmet>
        <title>Inscription - Runes et Destin</title>
        <meta
          name="description"
          content="Inscrivez-vous pour accéder au glossaire des runes nordiques et découvrir leurs significations."
        />
      </Helmet>
      <main className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 block">
          <img
            src={fondInscription}
            alt="Fond inscription"
            className="h-full w-full object-cover object-top"
          />
        </div>

        <section className="relative z-10 flex min-h-screen items-center">
          <div className="flex w-full justify-center lg:justify-start lg:pl-[10%]">
            <RegisterForm />
          </div>
        </section>

        <div className="absolute bottom-0 left-0 z-20 w-full"></div>
      </main>
    </>
  );
}

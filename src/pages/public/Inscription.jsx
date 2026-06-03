import HomeFooter from "../../components/pages/home/HomeFooter";
import RegisterForm from "../../components/forms/RegisterForm";

export default function Inscription() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 block">
        <img
          src="../../../src/assets/images/fond_inscription.png"
          alt="Fond inscription"
          className="h-full w-full object-cover object-top"
        />
      </div>

      <section className="relative z-10 flex min-h-screen items-center">
        <div className="flex w-full justify-center lg:justify-start lg:pl-[10%]">
          <RegisterForm />
        </div>
      </section>

      <div className="absolute bottom-0 left-0 z-20 w-full">
        <HomeFooter />
      </div>
    </main>
  );
}

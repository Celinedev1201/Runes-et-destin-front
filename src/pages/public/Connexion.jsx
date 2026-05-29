import HomeFooter from "../../components/pages/home/HomeFooter";
import ButtonGold from "../../components/buttons/ButtonGold";
import ButtonBlue from "../../components/buttons/ButtonBlue";

export default function Connexion() {
  return (
    <>
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 block">
        <img
          src="../../../src/assets/images/fond_connexion.png"
          alt="Hero"
          className="h-full w-full object-cover object-top"
        />
      </div>

      {/* Zone formulaire */}
     <section className="relative z-10 min-h-screen flex items-center">
  <div className="w-full flex justify-center lg:justify-end lg:pr-[32%]">
        <form className="w-full max-w-md rounded-lg border border-[#EFBB6F]/70 bg-[#070F24]/70 px-6 py-8 text-[#F2C76F] shadow-2xl backdrop-blur-sm">
          
          <h2 className="mb-6 text-center font-cormorantuppercase tracking-wide">
            Se connecter
          </h2>

          <p className="mb-6 text-center text-white/80">
            Bienvenue parmi les initiés<br />
            Connectez-vous pour accéder à votre espace sacré
          </p>

          <div className="mb-4 pb-2">
            <label className="mb-3 block  uppercase text-[#EFBB6F]">
              Email
            </label>
            <input
              type="email"
              placeholder="Votre email"
              className="w-full rounded-md border border-white/20 bg-white px-3 py-2  text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
            />
          </div>

          <div className="mb-4 pb-2">
            <label className="mb-2 block uppercase text-[#EFBB6F]">
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="Votre mot de passe"
              className="w-full rounded-md border border-white/20 bg-white px-3 py-2  text-[#070F24] outline-none focus:border-[#EFBB6F] focus:ring-2 focus:ring-[#EFBB6F]/40"
            />
          </div>

          <div className="mb-5 pb-2 text-left">
            <a href="#" className=" text-[#EFBB6F] underline hover:text-[#F2C76F]">
              Mot de passe oublié ?
            </a>
          </div>

          <div className="mt-6 pb-3 flex flex-col sm:flex-row justify-center items-center gap-4">
         <ButtonGold text="Me connecter" />
          <ButtonBlue text="Créer un compte" />
         </div>

        </form>
        </div> 
 
        </section>
              <div className="absolute bottom-0 left-0 z-20 w-full">
        <HomeFooter />
      </div>
    </main>
      </>
  );
}
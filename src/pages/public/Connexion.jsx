import LoginForm from "../../components/forms/LoginForm";
import useLogin from "../../hooks/UseLogin";
import { Helmet } from "react-helmet-async";
import fondConnexion from "../../assets/optimized/fond_connexion-1600w.jpg";
import ResponsiveBackgroundImage from "../../components/deco/ResponsiveBackgroundImage";

export default function Connexion() {
  const login = useLogin();

  return (
    <main className="relative min-h-[calc(100vh-80px)] overflow-hidden">
      <Helmet>
        <title>Connexion - Runes et Destin</title>
        <meta
          name="description"
          content="Connectez-vous à votre compte Runes et Destin pour accéder à vos tirages, interprétations et fonctionnalités personnalisées."
        />
      </Helmet>
      <div className="absolute inset-0">
        <ResponsiveBackgroundImage
          mobileSrc="/assets/fond_connexion-900w.jpg"
          desktopSrc={fondConnexion}
          alt="Connexion"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <section className="relative z-10 flex min-h-[calc(100vh-80px)] items-center justify-center px-6 py-12">
        <div className="w-full flex justify-center lg:justify-end lg:pr-[20%]">
          <LoginForm login={login} />
        </div>
      </section>
    </main>
  );
}

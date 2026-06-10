import LoginForm from "../../components/forms/LoginForm";
import useLogin from "../../hooks/UseLogin";

export default function Connexion() {
  const login = useLogin();

  return (
    <main className="relative min-h-[calc(100vh-80px)] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/fond_connexion.png"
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

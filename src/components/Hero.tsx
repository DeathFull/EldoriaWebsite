import { Header } from "@/components/Header.tsx";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__content">
        <div className="self-start">
          <Header />
        </div>
        <h1>Bienvenue dans Eldoria</h1>
        <p>Explorez un monde d'aventure, de mythes et d'histoires.</p>
      </div>
    </section>
  );
}

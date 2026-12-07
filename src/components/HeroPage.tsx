
import { ChevronDown } from "lucide-react";

type HeroPageProps = {
  surTitre: string;
  titre: string;
  titreGold: string;
  image: string;
  scrollTarget?: string;
};

export default function HeroPage({
  surTitre,
  titre,
  titreGold,
  image,
  scrollTarget = "objectif"
}: HeroPageProps) {
  return (
    <section className="relative isolate flex items-center justify-center overflow-hidden min-h-[420px] lg:min-h-[calc(55svh-55px)] lg:h-auto">

      {/* Image de fond et effets visuels */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt="Hero background"
          className="w-full h-full object-cover object-center opacity-80"
        />

        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 checkered-accent opacity-20" />
      </div>

      {/* Contenu */}
      <div className="relative z-10 text-center">

        <p className="font-racing text-base sm:text-xl tracking-[0.5em] text-[#C9A227] mb-4">
          {surTitre}
        </p>

        <h1 className="font-racing font-bold text-5xl sm:text-7xl lg:text-8xl leading-none mb-6">
          {titre}
          <br />
          <span className="gold-gradient">
            {titreGold}
          </span>
        </h1>

      </div>

      {/* Flèche de navigation */}
      <a
        href={`#${scrollTarget}`}
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 text-[#C9A227] animate-bounce"
      >
        <ChevronDown className="w-8 h-8" />
      </a>

    </section>
  );
}

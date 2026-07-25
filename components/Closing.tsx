import { Heart } from "lucide-react";

export default function Closing() {
  return (
    <footer className="paper-glow bg-[var(--paper-alt)] px-4 pb-20 pt-10 text-center sm:px-5 sm:pb-24 sm:pt-12">
      <div className="site-shell">
        <Heart
          className="mx-auto text-[var(--sage)]"
          size={28}
          strokeWidth={1.3}
          aria-hidden="true"
        />

        <p className="mt-7 text-[11px] uppercase tracking-[0.38em] text-[var(--sage-dark)] sm:tracking-[0.42em]">
          Esperamos por você
        </p>

        <h2 className="mx-auto mt-5 max-w-4xl font-serif text-5xl font-light leading-[1.05] sm:text-6xl">
          A sua presença tornará este dia ainda mais especial.
        </h2>

        <div className="mx-auto my-8 h-px w-28 bg-[var(--line)]" />

        <p className="mx-auto max-w-2xl text-lg leading-9 text-[var(--muted)]">
          Será uma alegria compartilhar esse momento com você.
        </p>

        <p className="mt-11 font-serif text-4xl italic text-[var(--sage-dark)] sm:mt-12">
          Deygles & Luiza
        </p>

        <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-[#71776e] sm:text-[11px] sm:tracking-[0.35em]">
          01 de novembro de 2026
        </p>
      </div>
    </footer>
  );
}
import {
  CalendarDays,
  ChevronDown,
  Clock3,
  Heart,
  Leaf,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="paper-glow relative flex min-h-[100svh] scroll-mt-16 items-center justify-center overflow-hidden px-5 pb-12 pt-28 text-center"
    >
      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <p className="hero-animate hero-delay-1 text-[11px] uppercase tracking-[0.42em] text-[var(--sage-dark)] sm:text-xs sm:tracking-[0.5em]">
          Chá de Casa Nova
        </p>

        <div className="hero-animate hero-delay-2 mx-auto my-6 flex w-36 items-center gap-3 sm:my-7 sm:w-40">
          <span className="h-px flex-1 bg-[var(--line)]" />
          <Leaf size={16} strokeWidth={1.2} className="text-[var(--sage)]" />
          <span className="h-px flex-1 bg-[var(--line)]" />
        </div>

        <h1 className="hero-animate hero-delay-3 font-serif text-[4.6rem] font-light leading-[1.02] tracking-[-0.05em] text-[#30342e] sm:text-8xl md:text-9xl">
          Deygles
        </h1>

        <span className="hero-animate hero-delay-4 my-1 block font-serif text-4xl italic text-[var(--sage)] sm:my-2 sm:text-5xl">
          &
        </span>

        <h1 className="hero-animate hero-delay-4 font-serif text-[4.6rem] font-light leading-[1.02] tracking-[-0.05em] text-[#30342e] sm:text-8xl md:text-9xl">
          Luiza
        </h1>

        <div className="hero-animate hero-delay-5 mx-auto mt-7 flex w-64 items-center gap-3 sm:mt-8 sm:w-96">
          <span className="h-px flex-1 bg-[var(--line)]" />
          <Heart size={15} strokeWidth={1.2} className="text-[var(--sage)]" />
          <span className="h-px flex-1 bg-[var(--line)]" />
        </div>

        <div className="hero-animate hero-delay-5 mx-auto mt-8 flex max-w-xl flex-col items-center justify-center gap-4 text-[#555c52] sm:mt-9 sm:flex-row sm:gap-8">
          <div className="flex items-center gap-3">
            <CalendarDays
              size={20}
              strokeWidth={1.4}
              className="text-[var(--sage)]"
            />
            <span className="text-sm sm:text-base">01 de novembro de 2026</span>
          </div>

          <span className="hidden h-5 w-px bg-[var(--line)] sm:block" />

          <div className="flex items-center gap-3">
            <Clock3
              size={20}
              strokeWidth={1.4}
              className="text-[var(--sage)]"
            />
            <span className="text-sm sm:text-base">14h30</span>
          </div>
        </div>

        <p className="hero-animate hero-delay-6 mx-auto mt-7 max-w-2xl text-base leading-8 text-[var(--muted)] sm:mt-8 sm:text-lg">
          Esperamos você para celebrar conosco este momento inesquecível.
        </p>

        <a
          href="#confirmacao"
          className="button-outline hero-animate hero-delay-6 mt-8 min-w-[250px] sm:mt-9"
        >
          Confirmar presença
        </a>

        <a
          href="#contagem"
          aria-label="Descer para conhecer os detalhes"
          className="hero-animate hero-delay-7 mx-auto mt-9 flex w-fit flex-col items-center gap-2 text-[var(--sage-dark)] sm:mt-10"
        >
          <ChevronDown size={24} strokeWidth={1.3} className="scroll-cue" />
          <span className="text-[9px] uppercase tracking-[0.28em] sm:text-[10px] sm:tracking-[0.3em]">
            Role para conhecer
          </span>
        </a>
      </div>
    </section>
  );
}

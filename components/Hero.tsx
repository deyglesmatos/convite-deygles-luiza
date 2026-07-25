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
      className="paper-glow relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-12 pt-28 text-center"
    >
      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <p className="text-[11px] uppercase tracking-[0.42em] text-[var(--sage-dark)] sm:text-xs sm:tracking-[0.5em]">
          Chá de Casa Nova
        </p>

        <div className="mx-auto my-6 flex w-36 items-center gap-3 sm:my-7 sm:w-40">
          <span className="h-px flex-1 bg-[var(--line)]" />

          <Leaf
            size={16}
            strokeWidth={1.2}
            className="text-[var(--sage)]"
          />

          <span className="h-px flex-1 bg-[var(--line)]" />
        </div>

        <h1 className="font-serif text-[4.6rem] font-light leading-[1.02] tracking-[-0.05em] text-[#30342e] sm:text-8xl md:text-9xl">
          Deygles
        </h1>

        <span className="my-1 block font-serif text-4xl italic text-[var(--sage)] sm:my-2 sm:text-5xl">
          &
        </span>

        <h1 className="font-serif text-[4.6rem] font-light leading-[1.02] tracking-[-0.05em] text-[#30342e] sm:text-8xl md:text-9xl">
          Luiza
        </h1>

        <div className="mx-auto mt-7 flex w-64 items-center gap-3 sm:mt-8 sm:w-96">
          <span className="h-px flex-1 bg-[var(--line)]" />

          <Heart
            size={15}
            strokeWidth={1.2}
            className="text-[var(--sage)]"
          />

          <span className="h-px flex-1 bg-[var(--line)]" />
        </div>

        <div className="mx-auto mt-8 flex max-w-xl flex-col items-center justify-center gap-4 text-[#555c52] sm:mt-9 sm:flex-row sm:gap-8">
          <div className="flex items-center gap-3">
            <CalendarDays
              size={20}
              strokeWidth={1.4}
              className="text-[var(--sage)]"
            />

            <span className="text-sm sm:text-base">
              01 de novembro de 2026
            </span>
          </div>

          <span className="hidden h-5 w-px bg-[var(--line)] sm:block" />

          <div className="flex items-center gap-3">
            <Clock3
              size={20}
              strokeWidth={1.4}
              className="text-[var(--sage)]"
            />

            <span className="text-sm sm:text-base">
              14h30
            </span>
          </div>
        </div>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[var(--muted)] sm:mt-8 sm:text-lg">
          Esperamos você para celebrar conosco este momento inesquecível.
        </p>

        <a
          href="#confirmacao"
          className="button-outline mt-8 min-w-[250px] sm:mt-9"
        >
          Confirmar presença
        </a>

        <a
          href="#contagem"
          aria-label="Descer para conhecer os detalhes"
          className="mx-auto mt-9 flex w-fit flex-col items-center gap-2 text-[var(--sage-dark)] sm:mt-10"
        >
          <ChevronDown size={24} strokeWidth={1.3} />

          <span className="text-[9px] uppercase tracking-[0.28em] sm:text-[10px] sm:tracking-[0.3em]">
            Role para conhecer
          </span>
        </a>

        {/* Inspiração de cores */}

        <div className="mx-auto mt-10 max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.35em] text-[var(--sage-dark)]">
            Inspiração de cores
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-7">
            <div className="flex flex-col items-center">
              <span className="h-7 w-7 rounded-full border border-gray-300 bg-white shadow-sm" />
              <span className="mt-2 text-xs text-[var(--muted)]">
                Branco
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="h-7 w-7 rounded-full bg-[#222222]" />
              <span className="mt-2 text-xs text-[var(--muted)]">
                Preto
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="h-7 w-7 rounded-full border border-gray-300 bg-gradient-to-br from-[#fafafa] via-[#d9d9d9] to-[#9b9b9b]" />
              <span className="mt-2 text-xs text-[var(--muted)]">
                Inox
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="h-7 w-7 rounded-full bg-[#d7c1a0]" />
              <span className="mt-2 text-xs text-[var(--muted)]">
                Bege
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="h-7 w-7 rounded-full bg-[#c79a61]" />
              <span className="mt-2 text-xs text-[var(--muted)]">
                Bambu
              </span>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[var(--muted)]">
            Essas cores combinam com a decoração da nossa casa e podem servir
            como inspiração na escolha do presente.
          </p>
        </div>
      </div>
    </section>
  );
}
import { Gift } from "lucide-react";

const wishlistUrl =
  "https://wishpicks.com/wishlist/d43ee4b1-59db-46db-aa2c-6520dc494d12";

export default function Wishlist() {
  return (
    <section
      id="presentes"
      className="scroll-mt-16 bg-[var(--paper-alt)] px-4 py-20 text-center sm:px-5 sm:py-24"
    >
      <div className="site-shell">
        <article className="card mx-auto max-w-3xl px-6 py-12 sm:px-10 sm:py-14">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--sage-light)] text-[var(--sage-dark)]">
            <Gift size={28} strokeWidth={1.4} />
          </div>

          <p className="mt-7 text-[11px] uppercase tracking-[0.38em] text-[var(--sage-dark)] sm:tracking-[0.42em]">
            Com carinho
          </p>

          <h2 className="mt-4 font-serif text-5xl font-light leading-none sm:text-6xl">
            Lista de desejos
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[var(--muted)]">
            Sua presença já é o nosso maior presente. Mas, caso deseje nos
            presentear, preparamos uma lista com muito carinho.
          </p>

          <a
            href={wishlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button-outline mt-8 sm:mt-9"
          >
            Abrir lista de desejos
          </a>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            Pedimos que os presentes sejam embalados de forma que não seja
            possível identificar o que tem dentro. Assim, poderemos fazer um
            divertido jogo de adivinhação! Contamos com vocês!
          </p>
        </article>
      </div>
    </section>
  );
}
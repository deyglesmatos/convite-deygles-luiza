import { MessageCircle } from "lucide-react";

const whatsappNumber = "5522988103855";

const message = `Oi! Tudo bem?

Quero confirmar minha presença no Chá de Casa Nova de vocês.

Nome:
Quantidade de pessoas:

Até lá!`;

const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  message,
)}`;

export default function RSVP() {
  return (
    <section
      id="confirmacao"
      className="scroll-mt-16 bg-[var(--paper)] px-5 pb-10 pt-20 text-center sm:pb-12 sm:pt-24"
    >
      <div className="site-shell">
        <p className="text-[11px] uppercase tracking-[0.4em] text-[var(--sage-dark)]">
          Confirmação
        </p>

        <h2 className="mt-4 font-serif text-5xl font-light sm:text-6xl">
          Confirme sua presença
        </h2>

        <p className="mx-auto mt-5 max-w-lg leading-7 text-[var(--muted)]">
          Ao abrir o WhatsApp, preencha seu nome e a quantidade de pessoas que
          irão com você.
        </p>

        <div className="card mx-auto mt-10 max-w-2xl px-6 py-12 sm:px-10 sm:py-14">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--sage-light)] text-[var(--sage-dark)]">
            <MessageCircle
              size={30}
              strokeWidth={1.4}
              aria-hidden="true"
            />
          </div>

          <h3 className="mt-6 font-serif text-4xl font-light">
            Esperamos por você
          </h3>

          <p className="mx-auto mt-4 max-w-md leading-7 text-[var(--muted)]">
            A mensagem será aberta já preparada. Basta completar seu nome e a
            quantidade de convidados antes de enviar.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button-solid mt-8 w-full sm:w-auto"
          >
            <MessageCircle
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Confirmar presença
          </a>
        </div>
      </div>
    </section>
  );
}
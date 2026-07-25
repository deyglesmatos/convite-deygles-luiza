import { CalendarDays, Clock3, MapPin } from "lucide-react";

const mapsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=-22.26438262672624,-42.63127870284345";

const details = [
  { icon: CalendarDays, title: "Data", text: "01 de novembro de 2026" },
  { icon: Clock3, title: "Horário", text: "14h30" },
  { icon: MapPin, title: "Localização", text: "Campo do Coelho - NF" },
];

export default function Location() {
  return (
    <section
      id="local"
      className="scroll-mt-16 bg-[var(--paper)] px-4 py-20 text-center sm:px-5 sm:py-24"
    >
      <div className="site-shell">
        <p className="text-[11px] uppercase tracking-[0.38em] text-[var(--sage-dark)] sm:tracking-[0.45em]">
          Nosso encontro
        </p>

        <h2 className="mt-4 font-serif text-5xl font-light leading-none sm:text-6xl">
          Local do evento
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
          Preparamos tudo com muito carinho e esperamos encontrar você neste
          dia tão especial.
        </p>

        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:mt-12 md:grid-cols-3">
          {details.map(({ icon: Icon, title, text }) => (
            <article key={title} className="card px-6 py-8 sm:py-9">
              <Icon
                className="mx-auto text-[var(--sage)]"
                size={28}
                strokeWidth={1.4}
                aria-hidden="true"
              />

              <h3 className="mt-4 font-serif text-3xl font-light sm:text-4xl">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#666c63] sm:text-base">
                {text}
              </p>
            </article>
          ))}
        </div>

        <div className="card mx-auto mt-10 max-w-5xl overflow-hidden p-2 sm:mt-12">
          <iframe
            src="https://www.google.com/maps/embed?pb=!4v1784685414407!6m8!1m7!1s-I6xcKVwV5rkZfNFgEwVDQ!2m2!1d-22.26438262672624!2d-42.63127870284345!3f222.61703!4f0!5f0.7820865974627469"
            title="Localização do Chá de Casa Nova"
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-[320px] w-full rounded-[1.55rem] border-0 sm:h-[420px] md:h-[520px]"
          />
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="button-outline mt-8 sm:mt-9"
        >
          <MapPin size={17} strokeWidth={1.4} aria-hidden="true" />
          Como chegar
        </a>
      </div>
    </section>
  );
}

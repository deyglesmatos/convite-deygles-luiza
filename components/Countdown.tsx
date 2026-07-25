type TimeLeft = {
  dias: number;
  horas: number;
  minutos: number;
};

const EVENT_TIMESTAMP = new Date("2026-11-01T14:30:00-03:00").getTime();

function calculateTimeLeft(): TimeLeft {
  const remaining = Math.max(EVENT_TIMESTAMP - Date.now(), 0);

  return {
    dias: Math.floor(remaining / 86_400_000),
    horas: Math.floor((remaining % 86_400_000) / 3_600_000),
    minutos: Math.floor((remaining % 3_600_000) / 60_000),
  };
}

export default function Countdown() {
  const timeLeft = calculateTimeLeft();

  const items = [
    { label: "Dias", value: timeLeft.dias },
    { label: "Horas", value: timeLeft.horas },
    { label: "Minutos", value: timeLeft.minutos },
  ];

  return (
    <section
      id="contagem"
      className="scroll-mt-16 bg-[var(--paper-alt)] px-4 py-20 text-center sm:px-5 sm:py-24"
    >
      <div className="site-shell">
        <p className="text-[11px] uppercase tracking-[0.38em] text-[var(--sage-dark)] sm:tracking-[0.45em]">
          Está chegando
        </p>

        <h2 className="mx-auto mt-4 max-w-3xl font-serif text-5xl font-light leading-[0.95] sm:text-6xl">
          Contagem regressiva
        </h2>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 min-[360px]:grid-cols-3 sm:mt-12 sm:gap-4">
          {items.map((item) => (
            <div
              key={item.label}
              className="card flex min-h-[145px] flex-col items-center justify-center px-2 py-6 sm:min-h-[180px] sm:px-4 sm:py-8"
            >
              <strong className="block font-serif text-5xl font-light leading-none text-[var(--sage-dark)] sm:text-6xl">
                {String(item.value).padStart(2, "0")}
              </strong>

              <span className="mt-4 block text-[9px] uppercase tracking-[0.14em] text-[#697064] sm:text-[10px] sm:tracking-[0.23em]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

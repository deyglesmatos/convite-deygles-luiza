import { Leaf } from "lucide-react";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Contagem", href: "#contagem" },
  { label: "Local", href: "#local" },
  { label: "Presentes", href: "#presentes" },
  { label: "Confirmar", href: "#confirmacao" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[#fafbf8]/95 backdrop-blur-xl">
      <div className="site-shell flex h-16 items-center justify-between">
        <a
          href="#inicio"
          aria-label="Ir para o início"
          className="font-serif text-3xl italic text-[var(--sage-dark)]"
        >
          D<span className="mx-1 text-[var(--sage)]">&</span>L
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.18em] text-[#4c5249] transition hover:text-[var(--sage)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Leaf
          size={22}
          strokeWidth={1.3}
          className="hidden text-[var(--sage)] md:block"
          aria-hidden="true"
        />

        <details className="group relative md:hidden">
          <summary
            aria-label="Abrir ou fechar menu"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] text-[var(--sage-dark)]"
          >
            <span className="flex w-5 flex-col gap-[5px]" aria-hidden="true">
              <span className="h-px w-full bg-current transition group-open:translate-y-[6px] group-open:rotate-45" />
              <span className="h-px w-full bg-current transition group-open:opacity-0" />
              <span className="h-px w-full bg-current transition group-open:-translate-y-[6px] group-open:-rotate-45" />
            </span>
          </summary>

          <nav
            aria-label="Navegação no celular"
            className="mobile-menu-panel absolute right-0 top-14 w-56 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] shadow-[0_18px_45px_rgba(71,82,65,0.15)]"
          >
            <div className="flex flex-col py-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-6 py-4 text-center text-xs uppercase tracking-[0.18em] text-[#4c5249] transition hover:bg-[var(--paper-alt)] hover:text-[var(--sage-dark)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}

import Link from "next/link";
import { Logo } from "./Logo";
import { CartButton } from "./cart/CartButton";

export const navLinks = [
  { href: "/produtos", label: "Produtos" },
  { href: "/chopp-para-bares-e-restaurantes", label: "Para empresas" },
  { href: "/eventos", label: "Eventos" },
  { href: "/calculadora-de-chopp", label: "Calculadora" },
  { href: "/localizacao", label: "Localização" },
  { href: "/perguntas-frequentes", label: "Dúvidas" },
  { href: "/contato", label: "Contato" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur supports-[backdrop-filter]:bg-ink/75">
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <Logo size="sm" />
          <span className="sr-only font-display text-xl leading-none text-foam sm:not-sr-only">
            Mais Chopp <span className="text-brand">Express</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-foam/85 transition hover:bg-white/5 hover:text-brand"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/produtos"
            className="hidden whitespace-nowrap rounded-full bg-brand px-4 py-2.5 text-sm font-extrabold text-ink transition hover:bg-brand-light sm:inline-block"
          >
            Fazer pedido
          </Link>
          <CartButton />

          {/* Menu mobile sem JavaScript: <details> nativo. */}
          <details className="group relative xl:hidden">
            <summary
              className="grid size-11 cursor-pointer list-none place-content-center rounded-full border border-white/15 [&::-webkit-details-marker]:hidden"
              aria-label="Abrir menu"
            >
              <span className="block h-0.5 w-5 bg-foam transition group-open:translate-y-[3px] group-open:rotate-45" />
              <span className="mt-1 block h-0.5 w-5 bg-foam transition group-open:-translate-y-[3px] group-open:-rotate-45" />
            </summary>
            <nav
              aria-label="Menu"
              className="absolute right-0 top-14 w-64 rounded-2xl border border-white/10 bg-ink-soft p-2 shadow-2xl"
            >
              <ul>
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block rounded-xl px-4 py-3 font-semibold hover:bg-white/5 hover:text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/chopp" className="block rounded-xl px-4 py-3 font-semibold hover:bg-white/5 hover:text-brand">
                    Marcas
                  </Link>
                </li>
                <li>
                  <Link href="/sobre" className="block rounded-xl px-4 py-3 font-semibold hover:bg-white/5 hover:text-brand">
                    Sobre nós
                  </Link>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

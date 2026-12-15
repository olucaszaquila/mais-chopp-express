import Link from "next/link";
import { Logo } from "./Logo";
import { CartButton } from "./cart/CartButton";
import { MobileMenu } from "./MobileMenu";

export const navLinks = [
  { href: "/produtos", label: "Produtos" },
  { href: "/chopp-para-bares-e-restaurantes", label: "Para empresas" },
  { href: "/eventos", label: "Eventos" },
  { href: "/calculadora-de-chopp", label: "Calculadora" },
  { href: "/localizacao", label: "Localização" },
  { href: "/perguntas-frequentes", label: "Dúvidas" },
  { href: "/contato", label: "Contato" },
];

const mobileLinks = [
  ...navLinks,
  { href: "/chopp", label: "Marcas" },
  { href: "/sobre", label: "Sobre nós" },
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

          <MobileMenu links={mobileLinks} />
        </div>
      </div>
    </header>
  );
}

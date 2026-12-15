import Link from "next/link";
import { Logo } from "./Logo";
import { ClockIcon, InstagramIcon, PinIcon, WhatsAppIcon } from "./icons";
import { mapsSearchUrl, site, whatsappLink } from "@/lib/site";
import { brands, cities } from "@/lib/content";

export function Footer() {
  const { address, openingHours } = site;
  return (
    <footer className="mt-24 border-t border-white/10 bg-ink-soft">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Logo size="md" />
            <p className="font-display text-2xl leading-tight">
              Mais Chopp <span className="text-brand">Express</span>
            </p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-foam/75">{site.description}</p>
        </div>

        <div>
          <h2 className="font-display text-lg text-brand">Contato</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={whatsappLink()} className="flex items-center gap-2 hover:text-brand" rel="noopener">
                <WhatsAppIcon className="size-4" /> {site.whatsapp.display}
              </a>
            </li>
            <li>
              <a href={site.instagram.url} className="flex items-center gap-2 hover:text-brand" rel="noopener">
                <InstagramIcon className="size-4" /> {site.instagram.handle}
              </a>
            </li>
            <li className="flex items-start gap-2 text-foam/85">
              <PinIcon className="mt-0.5 size-4 shrink-0" />
              <a href={mapsSearchUrl()} rel="noopener" className="hover:text-brand">
                <address className="not-italic">
                  {address.street} — {address.neighborhood}
                  <br />
                  {address.city}/{address.state}
                  {address.postalCode && ` · CEP ${address.postalCode}`}
                </address>
              </a>
            </li>
            <li className="flex items-start gap-2 text-foam/85">
              <ClockIcon className="mt-0.5 size-4 shrink-0" />
              <span>
                {openingHours.label}
                <br />
                Segunda: fechado
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg text-brand">Chopp</h2>
          <ul className="mt-4 space-y-2 text-sm text-foam/85">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={`/chopp/${b.slug}`} className="hover:text-brand">
                  Chopp {b.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/chopp-para-bares-e-restaurantes" className="hover:text-brand">
                Para bares e restaurantes
              </Link>
            </li>
            <li>
              <Link href="/calculadora-de-chopp" className="hover:text-brand">
                Calculadora de chopp
              </Link>
            </li>
            <li>
              <Link href="/eventos" className="hover:text-brand">
                Agenda de eventos
              </Link>
            </li>
            <li>
              <Link href="/produtos" className="hover:text-brand">
                Produtos e pedidos
              </Link>
            </li>
            <li>
              <Link href="/pedidos" className="hover:text-brand">
                Pedido para empresas
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg text-brand">Entrega e instalação</h2>
          <p className="mt-4 text-sm leading-relaxed text-foam/85">
            Loja em Itanhaém. Entregamos e instalamos a chopeira em {cities.map((c) => c.name).join(", ").replace(/, ([^,]*)$/, " e $1")}.
          </p>
          <Link href="/localizacao" className="mt-3 inline-block text-sm font-bold text-brand hover:underline">
            Ver localização
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-foam/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {site.name}
            {site.cnpj && ` · CNPJ ${site.cnpj}`} ·{" "}
            <Link href="/sobre" className="hover:text-brand">
              Sobre nós
            </Link>
          </p>
          {/* Aviso obrigatório em publicidade de bebidas alcoólicas (CONAR/Lei 9.294/96). */}
          <p className="font-semibold text-foam/80">
            Beba com moderação. Venda proibida para menores de 18 anos. Se beber, não dirija.
          </p>
        </div>
      </div>
    </footer>
  );
}

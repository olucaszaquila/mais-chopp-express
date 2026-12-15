import Link from "next/link";
import type { Metadata } from "next";
import { ChoppGlass } from "@/components/ChoppGlass";
import { ArrowIcon, CalendarIcon, CheckIcon, HandshakeIcon, MugIcon, PinIcon, TruckIcon } from "@/components/icons";
import { ButtonLink, CtaBand, FaqList, SectionTitle, WhatsAppButton } from "@/components/ui";
import { EventCard } from "@/components/EventCard";
import { brands, cities, faqs } from "@/lib/content";
import { sortedEvents } from "@/lib/events";
import { addressLine, mapsDirectionsUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Mais Chopp Express | Distribuidora de Chopp em Itanhaém e Baixada Santista",
  description:
    "Chopp gelado com preço de fábrica em Itanhaém, com entrega e chopeira instalada em toda a Baixada Santista. Distribuidor oficial Brahma, Heineken e Pabst para bares, restaurantes, festas e eventos.",
  path: "/",
  absoluteTitle: true,
});

const audiences = [
  {
    icon: MugIcon,
    title: "Bares e restaurantes",
    text: "Abastecimento com preço de fábrica e entrega programada para o seu estabelecimento não ficar sem chopp.",
    href: "/chopp-para-bares-e-restaurantes",
  },
  {
    icon: CalendarIcon,
    title: "Festas e eventos",
    text: "Aniversários, casamentos, formaturas e confraternizações. Use a calculadora para saber quantos litros pedir.",
    href: "/calculadora-de-chopp",
  },
  {
    icon: HandshakeIcon,
    title: "Parceiros",
    text: "Quiosques, casas de show e empresas da região que querem uma distribuidora parceira e confiável.",
    href: "/pedidos",
  },
  {
    icon: TruckIcon,
    title: "Entrega e instalação",
    text: "Saímos de Itanhaém e levamos o chopp com a chopeira instalada para toda a região.",
    href: "/localizacao",
  },
];

const steps = [
  { n: "1", title: "Escolha o chopp", text: "Brahma, Heineken ou Pabst — ou combine as marcas." },
  { n: "2", title: "Mande o pedido", text: "Monte o carrinho no site e finalize pelo WhatsApp." },
  { n: "3", title: "Receba gelado", text: "Entrega com chopeira instalada ou retirada na loja em Itanhaém." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(244,188,33,0.22),transparent_55%)]">
        <div className="container-page grid items-center gap-10 py-14 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-sm font-bold text-brand">
              <PinIcon className="size-4" /> Itanhaém · Baixada Santista
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[0.95] md:text-7xl">
              Distribuidora de chopp <span className="text-brand">em Itanhaém</span>
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-foam/85">
              <strong className="text-foam">Chopp gelado com preço de fábrica.</strong> Distribuidor oficial{" "}
              <strong className="text-brand">Brahma, Heineken e Pabst</strong> para bares, restaurantes, festas e eventos, com entrega e instalação em toda a região.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/produtos">
                Fazer pedido <ArrowIcon />
              </ButtonLink>
              <WhatsAppButton variant="outline" message="Olá! Vim pelo site e quero um orçamento de chopp." label="Orçamento no WhatsApp" />
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-foam/80">
              {["Preço de fábrica", "Distribuidor oficial", "Chopeira instalada"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckIcon className="size-4 text-brand" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <ChoppGlass className="mx-auto aspect-[32/38] w-full max-w-sm" />
        </div>
      </section>

      {/* MARCAS */}
      <section className="container-page mt-16" aria-labelledby="marcas">
        <SectionTitle
          eyebrow="Distribuidor oficial"
          title={<span id="marcas">Os chopps que o seu cliente pede</span>}
          lead="Trabalhamos com marcas que vendem sozinhas. Escolha uma ou monte o mix ideal para o seu bar ou festa."
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {brands.map((b) => (
            <li key={b.slug}>
              <Link
                href={`/chopp/${b.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-white/10 bg-ink-soft p-7 transition hover:-translate-y-1 hover:border-brand"
              >
                <span className="text-sm font-bold uppercase tracking-widest text-foam/60">{b.style}</span>
                <h3 className="mt-2 font-display text-4xl text-brand">Chopp {b.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-foam/80">{b.idealFor.slice(0, 3).join(" · ")}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-bold group-hover:text-brand">
                  Saiba mais <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* PÚBLICO */}
      <section className="mt-24 bg-brand py-20 text-ink" aria-labelledby="atendemos">
        <div className="container-page">
          <h2 id="atendemos" className="max-w-2xl font-display text-4xl leading-tight md:text-5xl">
            Atendemos bares, restaurantes, eventos e aniversários
          </h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map(({ icon: Icon, title, text, href }) => (
              <li key={title}>
                <Link href={href} className="group flex h-full flex-col rounded-3xl bg-ink p-7 text-foam transition hover:-translate-y-1">
                  <span className="grid size-16 place-content-center rounded-full bg-brand text-ink">
                    <Icon />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-brand">{title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-foam/80">{text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold group-hover:text-brand">
                    Ver mais <ArrowIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="container-page mt-24" aria-labelledby="como-funciona">
        <SectionTitle eyebrow="Simples assim" title={<span id="como-funciona">Como pedir seu chopp</span>} />
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="rounded-3xl border border-white/10 p-7">
              <span className="font-display text-6xl text-brand">{s.n}</span>
              <h3 className="mt-2 text-xl font-extrabold">{s.title}</h3>
              <p className="mt-2 text-foam/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* LOCALIZAÇÃO */}
      <section className="container-page mt-24" aria-labelledby="onde-estamos">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-ink-soft p-8 md:grid-cols-[1.3fr_1fr] md:p-12">
          <div>
            <SectionTitle
              eyebrow="Onde estamos"
              title={<span id="onde-estamos">Loja em Itanhaém, entrega em toda a região</span>}
              lead="Passe na loja para retirar o seu barril ou receba o chopp com a chopeira instalada na sua festa, bar ou evento."
            />
            <ul className="mt-6 flex flex-wrap gap-2">
              {cities.map((c) => (
                <li key={c.slug} className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-semibold">
                  {c.name}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center gap-4 rounded-3xl bg-ink p-7">
            <PinIcon className="size-10 text-brand" />
            <address className="text-xl font-semibold not-italic">{addressLine()}</address>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={mapsDirectionsUrl()}>Como chegar</ButtonLink>
              <ButtonLink href="/localizacao" variant="outline">
                Ver detalhes
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTOS */}
      <section className="container-page mt-24" aria-labelledby="agenda">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Agenda" title={<span id="agenda">Por onde a Mais Chopp passa</span>} />
          <Link href="/eventos" className="inline-flex items-center gap-2 font-bold text-brand hover:underline">
            Ver todos os eventos <ArrowIcon />
          </Link>
        </div>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sortedEvents()
            .slice(0, 3)
            .map((e) => (
              <li key={e.slug}>
                <EventCard event={e} headingLevel="h3" />
              </li>
            ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="container-page mt-24" aria-labelledby="duvidas">
        <SectionTitle eyebrow="Dúvidas" title={<span id="duvidas">Perguntas frequentes</span>} />
        <div className="mt-8">
          <FaqList items={faqs.slice(0, 5)} withSchema={false} />
        </div>
        <Link href="/perguntas-frequentes" className="mt-6 inline-flex items-center gap-2 font-bold text-brand hover:underline">
          Ver todas as dúvidas <ArrowIcon />
        </Link>
      </section>

      <CtaBand />
    </>
  );
}

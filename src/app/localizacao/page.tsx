import type { Metadata } from "next";
import { MapEmbed } from "@/components/MapEmbed";
import { CheckIcon, ClockIcon, PinIcon, TruckIcon, WhatsAppIcon } from "@/components/icons";
import { ButtonLink, CtaBand, FaqList, PageHero, SectionTitle, WhatsAppButton } from "@/components/ui";
import { cities, type Faq } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { addressLine, mapsDirectionsUrl, mapsEmbedUrl, mapsSearchUrl, site, whatsappLink } from "@/lib/site";

const path = "/localizacao";

export const metadata: Metadata = pageMetadata({
  title: "Localização: loja de chopp em Itanhaém (Av. Washington Luiz, 247)",
  description:
    "Visite a Mais Chopp Express na Av. Washington Luiz, 247, Centro de Itanhaém. Retirada de barris no balcão e entrega com instalação de chopeira em toda a Baixada Santista.",
  path,
});

const pickup = [
  "Retire barris de Brahma, Heineken e Pabst no balcão",
  "Tire dúvidas e combine o pedido pessoalmente",
  "Leve a chopeira e receba as orientações de uso",
];

const delivery = [
  "Entrega do chopp no local da festa ou do estabelecimento",
  "Instalação e teste da chopeira pela nossa equipe",
  "Recolhimento dos barris e do equipamento depois do evento",
];

const localFaqs: Faq[] = [
  {
    q: "Onde fica a Mais Chopp Express?",
    a: `Nossa loja fica na ${addressLine()}, a poucos minutos do Centro Histórico e da praia. É o nosso único ponto comercial.`,
  },
  {
    q: "Vocês entregam fora de Itanhaém?",
    a: "Sim. Entregamos e instalamos a chopeira em Peruíbe, Mongaguá, Praia Grande e nas demais cidades da Baixada Santista. A taxa de entrega depende da distância e do tamanho do pedido: consulte pelo WhatsApp.",
  },
  {
    q: "Preciso agendar para retirar o chopp na loja?",
    a: "Recomendamos avisar pelo WhatsApp antes, principalmente em fins de semana e na temporada, para deixarmos o seu barril separado e gelado.",
  },
];

export default function LocalizacaoPage() {
  const { address, openingHours } = site;
  const card = "flex gap-4 rounded-3xl border border-white/10 bg-ink-soft p-6";

  return (
    <>
      <PageHero
        crumbs={[{ name: "Localização", path }]}
        eyebrow="Onde estamos"
        title={
          <>
            Nossa loja em <span className="text-brand">Itanhaém</span>
          </>
        }
        lead="Atendemos no balcão, no Centro de Itanhaém, e levamos o chopp com a chopeira instalada para festas, eventos e estabelecimentos em toda a região."
      >
        <ButtonLink href={mapsDirectionsUrl()}>
          <PinIcon /> Como chegar
        </ButtonLink>
        <WhatsAppButton variant="outline" message="Olá! Quero passar na loja da Mais Chopp Express. Qual o horário de hoje?" label="Confirmar horário" />
      </PageHero>

      <section className="container-page mt-12 grid gap-5 md:grid-cols-[1fr_1.3fr]" aria-labelledby="endereco">
        <div className="flex flex-col gap-5">
          <div className={card}>
            <PinIcon className="size-8 shrink-0 text-brand" />
            <div>
              <h2 id="endereco" className="font-display text-2xl">
                Endereço
              </h2>
              <address className="mt-1 text-lg not-italic">
                {address.street} — {address.neighborhood}
                <br />
                {address.city}/{address.state}
                {address.postalCode && ` · CEP ${address.postalCode}`}
              </address>
              <a href={mapsSearchUrl()} rel="noopener" className="mt-3 inline-block text-sm font-bold text-brand hover:underline">
                Abrir no Google Maps
              </a>
            </div>
          </div>
          <div className={card}>
            <ClockIcon className="size-8 shrink-0 text-brand" />
            <div>
              <h2 className="font-display text-2xl">Horário</h2>
              <p className="mt-1 text-lg">{openingHours?.label ?? "Confirme o horário de atendimento pelo WhatsApp."}</p>
            </div>
          </div>
          <a href={whatsappLink()} rel="noopener" className={`${card} transition hover:border-brand`}>
            <WhatsAppIcon className="size-8 shrink-0 text-brand" />
            <div>
              <h2 className="font-display text-2xl">WhatsApp</h2>
              <p className="mt-1 text-lg">{site.whatsapp.display}</p>
              <p className="text-sm text-foam/65">Pedidos, orçamentos e reservas de barril</p>
            </div>
          </a>
        </div>
        <MapEmbed src={mapsEmbedUrl()} title={`Mapa: ${site.name} em ${address.city}`} address={addressLine()} />
      </section>

      <section className="container-page mt-20 grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 p-7 md:p-9">
          <PinIcon className="size-9 text-brand" />
          <h2 className="mt-4 font-display text-3xl">Retirada na loja</h2>
          <p className="mt-2 text-foam/75">Para quem está em Itanhaém ou passando pela cidade.</p>
          <ul className="mt-6 space-y-3">
            {pickup.map((i) => (
              <li key={i} className="flex gap-3">
                <CheckIcon className="mt-0.5 size-5 shrink-0 text-brand" /> {i}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-brand/40 bg-ink-soft p-7 md:p-9">
          <TruckIcon className="size-9 text-brand" />
          <h2 className="mt-4 font-display text-3xl">Entrega e instalação</h2>
          <p className="mt-2 text-foam/75">Para festas, eventos, bares e restaurantes da região.</p>
          <ul className="mt-6 space-y-3">
            {delivery.map((i) => (
              <li key={i} className="flex gap-3">
                <CheckIcon className="mt-0.5 size-5 shrink-0 text-brand" /> {i}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page mt-20" aria-labelledby="regiao">
        <SectionTitle
          eyebrow="Região atendida"
          title={<span id="regiao">Do litoral sul a toda a Baixada Santista</span>}
          lead="Saímos de Itanhaém para entregar e instalar o chopp nestas cidades. Confirme a disponibilidade e a taxa para o seu endereço pelo WhatsApp."
        />
        <ul className="mt-8 flex flex-wrap gap-3">
          {cities.map((c, i) => (
            <li
              key={c.slug}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold ${i === 0 ? "bg-brand text-ink" : "border border-white/15"}`}
            >
              <PinIcon className="size-4" /> {c.name}
              {i === 0 && <span className="text-xs font-extrabold uppercase">· loja</span>}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-20 max-w-3xl">
        <h2 className="mb-6 font-display text-3xl">Dúvidas sobre a loja e a entrega</h2>
        <FaqList items={localFaqs} />
      </section>

      <CtaBand title="Passa aqui ou a gente leva até você" text="Retire na loja em Itanhaém ou receba o chopp com a chopeira instalada no seu evento." />
    </>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventCard } from "@/components/EventCard";
import { EventStatus } from "@/components/EventStatus";
import { JsonLd } from "@/components/JsonLd";
import { ArrowIcon, CalendarIcon, CheckIcon, ClockIcon, MugIcon, PinIcon } from "@/components/icons";
import { ButtonLink, CtaBand, PageHero, WhatsAppButton } from "@/components/ui";
import { brands } from "@/lib/content";
import { eventBySlug, events, formatEventDate, formatEventTime, sortedEvents, venueLabel } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";
import { eventSchema } from "@/lib/schema";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/eventos/[slug]">): Promise<Metadata> {
  const event = eventBySlug((await params).slug);
  if (!event) return {};
  return {
    ...pageMetadata({
      title: `${event.title} em ${event.venue.city}`,
      description: `${formatEventDate(event)}, em ${venueLabel(event)}. ${event.summary}`,
      path: `/eventos/${event.slug}`,
    }),
    // Eventos de exemplo não vão para o Google.
    ...(event.example && { robots: { index: false, follow: true } }),
  };
}

export default async function EventoPage({ params }: PageProps<"/eventos/[slug]">) {
  const event = eventBySlug((await params).slug);
  if (!event) notFound();

  const path = `/eventos/${event.slug}`;
  const taps = brands.filter((b) => event.taps.includes(b.slug));
  const others = sortedEvents()
    .filter((e) => e.slug !== event.slug)
    .slice(0, 3);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venueLabel(event)} - SP`)}`;

  const info = [
    { icon: CalendarIcon, label: "Data", value: formatEventDate(event) },
    { icon: ClockIcon, label: "Horário", value: formatEventTime(event) },
    { icon: PinIcon, label: "Local", value: `${venueLabel(event)}/SP` },
    { icon: MugIcon, label: "Entrada", value: event.entry.label },
  ];

  return (
    <>
      {!event.example && <JsonLd data={eventSchema(event)} />}
      <PageHero
        crumbs={[
          { name: "Eventos", path: "/eventos" },
          { name: event.title, path },
        ]}
        eyebrow={event.category}
        title={event.title}
        lead={event.summary}
      >
        <WhatsAppButton message={`Olá! Vi no site o evento "${event.title}" e quero mais informações.`} label="Quero saber mais" />
        <ButtonLink href={mapsUrl} variant="outline">
          <PinIcon /> Ver no mapa
        </ButtonLink>
        {event.link && (
          <ButtonLink href={event.link} variant="outline">
            Página oficial do evento <ArrowIcon />
          </ButtonLink>
        )}
      </PageHero>

      <section className="container-page mt-12 grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="prose-chopp max-w-none">
            <h2>Sobre o evento</h2>
            {event.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <h2 className="mt-10 font-display text-3xl">O que vai ter</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {event.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 rounded-2xl border border-white/10 px-5 py-4 font-semibold">
                <CheckIcon className="size-5 shrink-0 text-brand" /> {h}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 font-display text-3xl">Chopp na torneira</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {taps.map((b) => (
              <li key={b.slug}>
                <Link href={`/chopp/${b.slug}`} className="block rounded-2xl bg-brand p-5 text-ink transition hover:bg-brand-light">
                  <span className="font-display text-2xl">{b.name}</span>
                  <span className="block text-sm font-semibold">{b.style}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <aside className="rounded-3xl border border-brand/40 bg-ink-soft p-7 lg:sticky lg:top-24" aria-labelledby="info">
          <div className="flex items-center justify-between gap-3">
            <h2 id="info" className="font-display text-2xl text-brand">
              Informações
            </h2>
            <EventStatus end={event.end} />
          </div>
          <dl className="mt-5 space-y-5">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-3">
                <Icon className="size-6 shrink-0 text-brand" />
                <div>
                  <dt className="text-xs font-extrabold uppercase tracking-wider text-foam/60">{label}</dt>
                  <dd className="font-semibold first-letter:uppercase">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <p className="mt-6 rounded-2xl bg-ink px-4 py-3 text-xs leading-relaxed text-foam/70">
            Venda de bebidas alcoólicas proibida para menores de 18 anos. Programação sujeita a alterações: confirme com a
            organização antes de sair de casa.
          </p>
        </aside>
      </section>

      {others.length > 0 && (
        <section className="container-page mt-20" aria-labelledby="outros">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="outros" className="font-display text-3xl">
              Outros eventos
            </h2>
            <Link href="/eventos" className="inline-flex items-center gap-2 font-bold text-brand hover:underline">
              Ver agenda completa <ArrowIcon />
            </Link>
          </div>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((e) => (
              <li key={e.slug}>
                <EventCard event={e} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaBand title="Também quer chopp no seu evento?" text="Levamos o chopp e instalamos a chopeira em festas e eventos de Itanhaém e região." />
    </>
  );
}

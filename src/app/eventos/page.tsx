import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { EventCard } from "@/components/EventCard";
import { ArrowIcon, CalendarIcon, InstagramIcon } from "@/components/icons";
import { ButtonLink, CtaBand, PageHero, WhatsAppButton } from "@/components/ui";
import { agendaPoster, sortedEvents } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

const path = "/eventos";

export const metadata: Metadata = pageMetadata({
  title: "Agenda de Eventos com Chopp em Itanhaém e Região",
  description:
    "Agenda da Mais Chopp Express: festivais, encontros e eventos de praia em Itanhaém, Santos, Peruíbe e Bertioga com chopp gelado. Veja onde a gente vai estar.",
  path,
});

const eventTypes = ["Aniversários", "Casamentos", "Formaturas", "Churrascos", "Confraternizações", "Eventos corporativos", "Festivais", "Shows"];

export default function EventosPage() {
  const agenda = sortedEvents();
  return (
    <>
      <PageHero
        crumbs={[{ name: "Eventos", path }]}
        eyebrow="Agenda"
        title="Por onde a Mais Chopp passa"
        lead="Festivais, encontros e eventos de praia em toda a Baixada Santista onde você encontra o nosso chopp gelado. A agenda nova sai sempre no Instagram."
      >
        <ButtonLink href={site.instagram.url} variant="outline">
          <InstagramIcon /> Novidades no Instagram
        </ButtonLink>
      </PageHero>

      <section className="container-page mt-12 grid items-center gap-8 md:grid-cols-[minmax(0,22rem)_1fr]" aria-labelledby="cartaz">
        <a href={agendaPoster.postUrl} rel="noopener" className="block overflow-hidden rounded-3xl border border-white/10 transition hover:border-brand">
          <Image
            src={agendaPoster.src}
            width={agendaPoster.width}
            height={agendaPoster.height}
            alt={agendaPoster.alt}
            sizes="(min-width: 768px) 22rem, 100vw"
            className="h-auto w-full"
          />
        </a>
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-brand">Agenda de novembro</p>
          <h2 id="cartaz" className="mt-2 font-display text-3xl md:text-4xl">
            Quatro eventos, quatro cidades
          </h2>
          <p className="mt-3 max-w-xl text-foam/80">
            Em novembro a Mais Chopp Express rodou a Baixada: do Emissário de Santos ao Aeroporto de Itanhaém, passando pela
            Praia dos Baixos, em Peruíbe, e por Bertioga. Confira cada evento abaixo.
          </p>
        </div>
      </section>

      <section className="container-page mt-12" aria-labelledby="eventos-lista">
        <h2 id="eventos-lista" className="sr-only">
          Eventos
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {agenda.map((e) => (
            <li key={e.slug}>
              <EventCard event={e} headingLevel="h3" />
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-20">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-ink-soft p-8 md:grid-cols-[1.4fr_1fr] md:p-12">
          <div>
            <CalendarIcon className="size-10 text-brand" />
            <h2 className="mt-4 font-display text-3xl md:text-4xl">Quer chopp no seu evento?</h2>
            <p className="mt-3 text-foam/80">
              Levamos o chopp e instalamos a chopeira em festas particulares, eventos de empresa e festivais em Itanhaém e
              região. Você cuida dos convidados; a gente cuida do chopp gelado.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {eventTypes.map((t) => (
                <li key={t} className="rounded-full bg-brand px-4 py-1.5 text-sm font-bold text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center gap-3">
            <WhatsAppButton message="Olá! Quero chopp para um evento. Pode me passar um orçamento?" label="Orçamento para meu evento" />
            <Link
              href="/calculadora-de-chopp"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand px-6 py-3.5 font-extrabold text-brand transition hover:bg-brand hover:text-ink"
            >
              Calcular quantos litros <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand title="Vai rolar festa? Tem que ter chopp" text="Monte o pedido no site ou fale com a gente para levar a chopeira até o seu evento." />
    </>
  );
}

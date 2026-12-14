import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ArrowIcon, CheckIcon, PinIcon } from "@/components/icons";
import { ButtonLink, CtaBand, PageHero, WhatsAppButton } from "@/components/ui";
import { brands, cities } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";

export function generateStaticParams() {
  return cities.map((c) => ({ cidade: c.slug }));
}

const getCity = (slug: string) => cities.find((c) => c.slug === slug);

export async function generateMetadata({ params }: PageProps<"/entrega-de-chopp/[cidade]">): Promise<Metadata> {
  const city = getCity((await params).cidade);
  if (!city) return {};
  return pageMetadata({
    title: `Chopp em ${city.name} – Entrega de Chopp Brahma, Heineken e Pabst`,
    description: `Distribuidora de chopp em ${city.name}/SP. Chopp gelado com preço de fábrica para bares, restaurantes, festas e eventos. Atendemos ${city.areas.slice(0, 3).join(", ")} e região.`,
    path: `/entrega-de-chopp/${city.slug}`,
  });
}

export default async function CidadePage({ params }: PageProps<"/entrega-de-chopp/[cidade]">) {
  const city = getCity((await params).cidade);
  if (!city) notFound();

  const path = `/entrega-de-chopp/${city.slug}`;
  const nearby = cities.filter((c) => c.slug !== city.slug);

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: `Entrega de chopp em ${city.name}`,
          description: city.intro,
          path,
          areaName: `${city.name}, SP`,
        })}
      />
      <PageHero
        crumbs={[
          { name: "Cidades atendidas", path: "/entrega-de-chopp" },
          { name: city.name, path },
        ]}
        eyebrow={`${city.name} · SP`}
        title={`Chopp em ${city.name}`}
        lead={city.intro}
      >
        <WhatsAppButton message={`Olá! Quero chopp em ${city.name}.`} label={`Pedir chopp em ${city.name}`} />
        <ButtonLink href="/pedidos" variant="outline">
          Pedido para empresas
        </ButtonLink>
      </PageHero>

      <section className="container-page mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl">Chopp disponível em {city.name}</h2>
          <ul className="mt-6 space-y-4">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={`/chopp/${b.slug}`} className="group flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 hover:border-brand">
                  <span>
                    <span className="font-display text-xl text-brand">Chopp {b.name}</span>
                    <span className="ml-2 text-sm text-foam/60">{b.style}</span>
                  </span>
                  <ArrowIcon className="size-5 transition group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl">Bairros e regiões</h2>
          <p className="mt-3 text-foam/75">Atendemos {city.name} inteira, incluindo:</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {city.areas.map((a) => (
              <li key={a} className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-4 py-1.5 text-sm font-semibold">
                <PinIcon className="size-3.5 text-brand" /> {a}
              </li>
            ))}
          </ul>
          <ul className="mt-8 space-y-2">
            {["Bares, restaurantes e quiosques", "Aniversários, casamentos e confraternizações", "Entrega combinada pelo WhatsApp"].map((t) => (
              <li key={t} className="flex items-center gap-2 font-semibold">
                <CheckIcon className="size-5 text-brand" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page mt-16">
        <h2 className="font-display text-2xl">Também entregamos em</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {nearby.map((c) => (
            <li key={c.slug}>
              <Link href={`/entrega-de-chopp/${c.slug}`} className="inline-block rounded-full border border-white/15 px-4 py-1.5 text-sm font-semibold hover:border-brand hover:text-brand">
                Chopp em {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title={`Chopp gelado em ${city.name}`} />
    </>
  );
}

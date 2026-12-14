import Link from "next/link";
import type { Metadata } from "next";
import { ArrowIcon, PinIcon } from "@/components/icons";
import { CtaBand, PageHero } from "@/components/ui";
import { cities } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Entrega de Chopp na Baixada Santista: cidades atendidas",
  description:
    "Entregamos chopp Brahma, Heineken e Pabst em Santos, São Vicente, Guarujá, Praia Grande, Cubatão, Bertioga, Mongaguá, Itanhaém e Peruíbe.",
  path: "/entrega-de-chopp",
});

export default function CidadesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Cidades atendidas", path: "/entrega-de-chopp" }]}
        eyebrow="Entrega"
        title="Entrega de chopp em toda a Baixada Santista"
        lead="Do litoral norte ao litoral sul da Baixada, levamos chopp gelado para bares, restaurantes e festas. Escolha a sua cidade:"
      />
      <section className="container-page mt-12">
        <h2 className="sr-only">Cidades</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/entrega-de-chopp/${c.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-white/10 bg-ink-soft p-7 transition hover:border-brand"
              >
                <h3 className="flex items-center gap-2 font-display text-2xl text-brand">
                  <PinIcon /> Chopp em {c.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-foam/75">{c.intro}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold group-hover:text-brand">
                  Ver detalhes <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}

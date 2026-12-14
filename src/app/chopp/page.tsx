import Link from "next/link";
import type { Metadata } from "next";
import { ArrowIcon } from "@/components/icons";
import { CtaBand, PageHero } from "@/components/ui";
import { brands } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Marcas de Chopp: Brahma, Heineken e Pabst",
  description:
    "Conheça os chopps que distribuímos na Baixada Santista: Brahma (Pilsen), Heineken (Premium Lager puro malte) e Pabst (American Lager). Preço de fábrica.",
  path: "/chopp",
});

export default function MarcasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Marcas", path: "/chopp" }]}
        eyebrow="Distribuidor oficial"
        title="Nossas marcas de chopp"
        lead="Somos distribuidor oficial de três marcas com estilos diferentes, para atender do boteco ao casamento."
      />
      <section className="container-page mt-12">
        <h2 className="sr-only">Marcas disponíveis</h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {brands.map((b) => (
            <li key={b.slug}>
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-ink-soft p-8">
                <p className="text-sm font-bold uppercase tracking-widest text-foam/60">{b.style}</p>
                <h3 className="mt-2 font-display text-4xl text-brand">Chopp {b.name}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-foam/80">{b.description}</p>
                <Link href={`/chopp/${b.slug}`} className="mt-6 inline-flex items-center gap-2 font-bold text-brand hover:underline">
                  Ver chopp {b.name} <ArrowIcon />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}

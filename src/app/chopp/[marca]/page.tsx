import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/cart/ProductCard";
import { products } from "@/lib/products";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { ButtonLink, CtaBand, PageHero, WhatsAppButton } from "@/components/ui";
import { brands, cities } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";

export function generateStaticParams() {
  return brands.map((b) => ({ marca: b.slug }));
}

const getBrand = (slug: string) => brands.find((b) => b.slug === slug);

export async function generateMetadata({ params }: PageProps<"/chopp/[marca]">): Promise<Metadata> {
  const brand = getBrand((await params).marca);
  if (!brand) return {};
  return pageMetadata({
    title: `Chopp ${brand.name} em Itanhaém e Baixada Santista`,
    description: `Chopp ${brand.name} (${brand.style}) com preço de fábrica para bares, restaurantes e festas em Itanhaém e região, com entrega e chopeira instalada. Distribuidor oficial — peça pelo WhatsApp.`,
    path: `/chopp/${brand.slug}`,
  });
}

export default async function MarcaPage({ params }: PageProps<"/chopp/[marca]">) {
  const brand = getBrand((await params).marca);
  if (!brand) notFound();

  const path = `/chopp/${brand.slug}`;
  const others = brands.filter((b) => b.slug !== brand.slug);

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: `Distribuição de chopp ${brand.name}`,
          description: brand.description,
          path,
        })}
      />
      <PageHero
        crumbs={[
          { name: "Marcas", path: "/chopp" },
          { name: `Chopp ${brand.name}`, path },
        ]}
        eyebrow={brand.style}
        title={brand.headline}
        lead={brand.description}
      >
        <WhatsAppButton message={`Olá! Quero um orçamento de chopp ${brand.name}.`} label={`Pedir chopp ${brand.name}`} />
        <ButtonLink href="#comprar" variant="outline">
          Ver barris
        </ButtonLink>
      </PageHero>

      <section id="comprar" className="container-page mt-16 scroll-mt-24" aria-labelledby="comprar-titulo">
        <h2 id="comprar-titulo" className="font-display text-3xl">
          Peça chopp {brand.name}
        </h2>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products
            .filter((p) => p.brand.slug === brand.slug)
            .map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
        </ul>
      </section>

      <section className="container-page mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl">Ideal para</h2>
          <ul className="mt-6 space-y-3">
            {brand.idealFor.map((i) => (
              <li key={i} className="flex items-center gap-3 text-lg font-semibold">
                <CheckIcon className="size-5 text-brand" /> {i}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-ink-soft p-7">
          <h2 className="font-display text-2xl">Chopp {brand.name} na sua cidade</h2>
          <p className="mt-2 text-foam/75">
            Retire na nossa loja em Itanhaém ou receba o chopp {brand.name} com a chopeira instalada em:
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {cities.map((c) => (
              <li key={c.slug} className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-semibold">
                {c.name}
              </li>
            ))}
          </ul>
          <Link href="/localizacao" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline">
            Ver localização da loja <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="container-page mt-16">
        <h2 className="font-display text-3xl">Conheça também</h2>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {others.map((b) => (
            <li key={b.slug}>
              <Link href={`/chopp/${b.slug}`} className="group flex items-center justify-between rounded-3xl border border-white/10 p-6 hover:border-brand">
                <span>
                  <span className="block text-sm text-foam/60">{b.style}</span>
                  <span className="font-display text-2xl text-brand">Chopp {b.name}</span>
                </span>
                <ArrowIcon className="size-6 transition group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title={`Chopp ${brand.name} gelado, preço de fábrica`} />
    </>
  );
}

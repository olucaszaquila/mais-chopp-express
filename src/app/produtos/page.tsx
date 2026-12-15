import Link from "next/link";
import type { Metadata } from "next";
import { ProductCard } from "@/components/cart/ProductCard";
import { ArrowIcon } from "@/components/icons";
import { CtaBand, PageHero } from "@/components/ui";
import { brands } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { products } from "@/lib/products";

export const metadata: Metadata = pageMetadata({
  title: "Comprar Chopp na Baixada Santista — Barris Brahma, Heineken e Pabst",
  description:
    "Monte seu pedido de chopp: barris de Brahma, Heineken e Pabst para bares, restaurantes e festas em Itanhaém e região. Finalize pelo WhatsApp em poucos cliques.",
  path: "/produtos",
});

const steps = ["Escolha os barris", "Revise o carrinho", "Finalize no WhatsApp"];

export default function ProdutosPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Produtos", path: "/produtos" }]}
        eyebrow="Faça seu pedido"
        title="Chopp para comprar"
        lead="Escolha os barris, monte o carrinho e finalize pelo WhatsApp. Sem pagamento no site: a nossa equipe confirma preço, disponibilidade e entrega."
      >
        <ol className="flex flex-wrap gap-2 text-sm font-bold">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2">
              <span className="grid size-6 place-content-center rounded-full bg-brand text-ink">{i + 1}</span> {s}
            </li>
          ))}
        </ol>
        <Link href="/calculadora-de-chopp" className="inline-flex w-full items-center gap-2 text-sm font-bold text-brand hover:underline">
          Não sabe quantos litros pedir? Use a calculadora <ArrowIcon />
        </Link>
      </PageHero>

      {brands.map((b) => (
        <section key={b.slug} className="container-page mt-14" aria-labelledby={`marca-${b.slug}`}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id={`marca-${b.slug}`} className="font-display text-3xl md:text-4xl">
              Chopp <span className="text-brand">{b.name}</span>
            </h2>
            <Link href={`/chopp/${b.slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-foam/80 hover:text-brand">
              Sobre o chopp {b.name} <ArrowIcon />
            </Link>
          </div>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products
              .filter((p) => p.brand.slug === b.slug)
              .map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
          </ul>
        </section>
      ))}

      <CtaBand
        title="Não sabe quanto pedir?"
        text="Use a calculadora de festa ou chame a gente no WhatsApp que ajudamos a montar o pedido."
      />
    </>
  );
}

import type { Metadata } from "next";
import { ProductCard } from "@/components/cart/ProductCard";
import { CheckIcon } from "@/components/icons";
import { ButtonLink, PageHero, WhatsAppButton } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { products } from "@/lib/products";

export const metadata: Metadata = pageMetadata({
  title: "Pedido de Chopp para Empresas (CNPJ)",
  description:
    "Faça o pedido de chopp Brahma, Heineken ou Pabst para o seu bar, restaurante ou empresa em Itanhaém e região. Preço de fábrica e entrega programada.",
  path: "/pedidos",
});

const perks = ["Preço de fábrica para CNPJ", "Entrega programada", "Mix de marcas no mesmo pedido", "Atendimento direto pelo WhatsApp"];

export default function PedidosPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Pedido para empresas", path: "/pedidos" }]}
        eyebrow="Pessoa jurídica"
        title="Pedido de chopp para empresas"
        lead="Adicione os barris ao carrinho e finalize informando o CNPJ. O pedido chega organizado no nosso WhatsApp e a equipe confirma preço, disponibilidade e horário de entrega."
      >
        <ButtonLink href="/carrinho">Ver carrinho</ButtonLink>
        <WhatsAppButton variant="outline" message="Olá! Tenho um CNPJ e quero fazer um pedido de chopp." label="Falar com um consultor" />
      </PageHero>

      <div className="container-page mt-12 grid gap-10 lg:grid-cols-[1fr_18rem]">
        <section aria-labelledby="barris">
          <h2 id="barris" className="font-display text-3xl">
            Escolha os barris
          </h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {products.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>

        <aside className="h-fit space-y-5 rounded-3xl border border-white/10 bg-ink-soft p-7 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl text-brand">Vantagens para empresas</h2>
          <ul className="space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex gap-2 font-semibold">
                <CheckIcon className="mt-0.5 size-5 shrink-0 text-brand" /> {p}
              </li>
            ))}
          </ul>
          <ButtonLink href="/carrinho">Finalizar pedido</ButtonLink>
        </aside>
      </div>
    </>
  );
}

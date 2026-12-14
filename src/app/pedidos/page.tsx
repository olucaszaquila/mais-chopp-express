import type { Metadata } from "next";
import { OrderForm } from "@/components/OrderForm";
import { CheckIcon } from "@/components/icons";
import { PageHero, WhatsAppButton } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Pedido de Chopp para Empresas (CNPJ)",
  description:
    "Faça o pedido de chopp Brahma, Heineken ou Pabst para o seu bar, restaurante ou empresa na Baixada Santista. Preço de fábrica e entrega programada.",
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
        lead="Monte o pedido do seu bar, restaurante ou empresa em poucos cliques. Ele chega organizado no nosso WhatsApp e a nossa equipe confirma preço, disponibilidade e horário de entrega."
      />
      <div className="container-page mt-12 grid gap-12 lg:grid-cols-[1fr_20rem]">
        <OrderForm />
        <aside className="h-fit space-y-6 rounded-3xl border border-white/10 bg-ink-soft p-7 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl text-brand">Vantagens para empresas</h2>
          <ul className="space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex gap-2 font-semibold">
                <CheckIcon className="mt-0.5 size-5 shrink-0 text-brand" /> {p}
              </li>
            ))}
          </ul>
          <p className="text-sm text-foam/70">Prefere falar direto com a gente?</p>
          <WhatsAppButton variant="outline" message="Olá! Tenho um CNPJ e quero fazer um pedido de chopp." />
        </aside>
      </div>
    </>
  );
}

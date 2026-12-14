import type { Metadata } from "next";
import { CtaBand, FaqList, PageHero } from "@/components/ui";
import { faqs } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Perguntas Frequentes sobre Chopp",
  description:
    "Tire suas dúvidas: marcas de chopp, pedidos para CNPJ, quantos litros por pessoa, cidades atendidas na Baixada Santista e retirada no local.",
  path: "/perguntas-frequentes",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Perguntas frequentes", path: "/perguntas-frequentes" }]}
        eyebrow="Dúvidas"
        title="Perguntas frequentes"
        lead="Reunimos as dúvidas mais comuns de quem compra chopp com a gente. Não achou a sua? Chama no WhatsApp."
      />
      <section className="container-page mt-12 max-w-3xl">
        <h2 className="sr-only">Lista de perguntas</h2>
        <FaqList items={faqs} />
      </section>
      <CtaBand />
    </>
  );
}

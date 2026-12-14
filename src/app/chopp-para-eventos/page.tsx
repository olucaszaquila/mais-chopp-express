import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PartyCalculator } from "@/components/PartyCalculator";
import { CtaBand, FaqList, PageHero, WhatsAppButton } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";
import type { Faq } from "@/lib/content";

const title = "Chopp para Festas e Eventos na Baixada Santista";
const description =
  "Chopp Brahma, Heineken e Pabst para aniversários, casamentos, formaturas e eventos em Santos e região. Calcule quantos litros você precisa e peça pelo WhatsApp.";
const path = "/chopp-para-eventos";

export const metadata: Metadata = pageMetadata({ title, description, path });

const eventTypes = ["Aniversários", "Casamentos", "Formaturas", "Churrascos", "Confraternizações", "Eventos corporativos", "Festas de fim de ano", "Casas de temporada"];

const eventFaqs: Faq[] = [
  {
    q: "Quantos litros de chopp por pessoa em uma festa?",
    a: "Considere de 1 a 1,5 litro por convidado que bebe em uma festa de 4 a 5 horas. Em dias quentes, eventos ao ar livre ou festas mais longas, a média pode chegar a 2 litros por pessoa.",
  },
  {
    q: "Com quanto tempo de antecedência devo pedir o chopp?",
    a: "O ideal é reservar com alguns dias de antecedência, principalmente em fins de semana, feriados e na temporada de verão. Fale com a gente pelo WhatsApp para confirmar a disponibilidade para a sua data.",
  },
  {
    q: "Posso misturar marcas na mesma festa?",
    a: "Pode sim. Uma combinação comum é Brahma para a maioria dos convidados e Heineken como opção premium.",
  },
];

export default function EventosPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: title, description, path })} />
      <PageHero
        crumbs={[{ name: "Festas e eventos", path }]}
        eyebrow="Eventos"
        title="Chopp para festas e eventos"
        lead="Vai fazer aniversário, casamento ou confraternização? Levamos chopp gelado de Brahma, Heineken ou Pabst para a sua festa em qualquer cidade da Baixada Santista."
      >
        <WhatsAppButton message="Olá! Quero um orçamento de chopp para uma festa." label="Orçamento para minha festa" />
      </PageHero>

      <section className="container-page mt-16">
        <h2 className="sr-only">Tipos de evento que atendemos</h2>
        <ul className="flex flex-wrap gap-3">
          {eventTypes.map((t) => (
            <li key={t} className="rounded-full bg-brand px-5 py-2 font-bold text-ink">
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-12">
        <PartyCalculator />
      </section>

      <section className="container-page prose-chopp mt-16 max-w-3xl">
        <h2>Como calcular a quantidade de chopp para a festa</h2>
        <p>
          A conta mais usada é de <strong>1 a 1,5 litro de chopp por convidado</strong> que bebe, para uma festa de 4 a 5
          horas. Desconte crianças e quem não bebe álcool, e aumente a margem em dias quentes — no verão do litoral o
          chopp vai mais rápido.
        </p>
        <p>
          Exemplo: uma festa com 60 adultos, 5 horas de duração e calor pede cerca de 90 litros. Na dúvida, chame a
          gente: ajudamos a dimensionar o pedido para não faltar nem sobrar.
        </p>
      </section>

      <section className="container-page mt-16 max-w-3xl">
        <h2 className="mb-6 font-display text-3xl">Dúvidas sobre chopp para festas</h2>
        <FaqList items={eventFaqs} />
      </section>

      <CtaBand title="Sua festa merece chopp gelado" text="Mande a data, o local e o número de convidados que a gente monta o orçamento." />
    </>
  );
}

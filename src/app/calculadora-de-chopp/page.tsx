import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PartyCalculator } from "@/components/PartyCalculator";
import { ArrowIcon } from "@/components/icons";
import { CtaBand, FaqList, PageHero } from "@/components/ui";
import type { Faq } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, site } from "@/lib/site";

const path = "/calculadora-de-chopp";
const title = "Calculadora de Chopp: quantos litros por pessoa na festa";
const description =
  "Calcule quantos litros de chopp você precisa para a sua festa e veja quantos barris pedir. Simule por número de convidados, duração e calor, e monte o pedido em Itanhaém e região.";

export const metadata: Metadata = pageMetadata({ title, description, path });

const calcFaqs: Faq[] = [
  {
    q: "Quantos litros de chopp por pessoa em uma festa?",
    a: "Considere de 1 a 1,5 litro por convidado que bebe em uma festa de 4 a 5 horas. Em dias quentes, eventos ao ar livre ou festas mais longas, a média pode chegar a 2 litros por pessoa.",
  },
  {
    q: "Quantos barris de chopp preciso para 100 pessoas?",
    a: "Para 100 convidados que bebem, em uma festa de 5 horas no calor, a estimativa é de cerca de 150 litros: três barris de 50 litros. Use a calculadora acima para ajustar ao seu evento.",
  },
  {
    q: "Com quanto tempo de antecedência devo pedir o chopp?",
    a: "O ideal é reservar com alguns dias de antecedência, principalmente em fins de semana, feriados e na temporada de verão. Fale com a gente pelo WhatsApp para confirmar a disponibilidade para a sua data.",
  },
  {
    q: "Posso misturar marcas na mesma festa?",
    a: "Pode sim. Uma combinação comum é Brahma para a maioria dos convidados e Heineken como opção premium. No carrinho, é só adicionar barris de marcas diferentes.",
  },
  {
    q: "A chopeira está inclusa?",
    a: "Entregamos e instalamos a chopeira junto com o chopp em Itanhaém e região. No carrinho, marque que precisa de chopeira para a equipe incluir no orçamento.",
  },
];

const calculatorSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Calculadora de chopp para festas",
  url: absoluteUrl(path),
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  inLanguage: "pt-BR",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
  publisher: { "@type": "Organization", name: site.name, url: site.url },
};

export default function CalculadoraPage() {
  return (
    <>
      <JsonLd data={calculatorSchema} />
      <PageHero
        crumbs={[{ name: "Calculadora de chopp", path }]}
        eyebrow="Ferramenta grátis"
        title="Calculadora de chopp"
        lead="Descubra quantos litros de chopp a sua festa precisa e quais barris pedir. Depois é só mandar para o carrinho e finalizar pelo WhatsApp."
      />

      <section className="container-page mt-12">
        <PartyCalculator />
      </section>

      <section className="container-page prose-chopp mt-16 max-w-3xl">
        <h2>Como calcular a quantidade de chopp para a festa</h2>
        <p>
          A conta mais usada é de <strong>1 a 1,5 litro de chopp por convidado</strong> que bebe, para uma festa de 4 a 5
          horas. Desconte crianças e quem não bebe álcool, e aumente a margem em dias quentes: no verão do litoral o chopp
          vai mais rápido.
        </p>
        <p>
          Exemplo: uma festa com 60 adultos, 5 horas de duração e calor pede cerca de 90 litros: três barris de 30 litros. Na dúvida, chame a gente: ajudamos a dimensionar o
          pedido para não faltar nem sobrar.
        </p>
        <h2>Barril de 30 ou de 50 litros?</h2>
        <p>
          Para festas menores, o barril de 30 litros é mais fácil de acabar ainda bem gelado. A partir de umas 50 pessoas,
          os barris de 50 litros costumam sair mais em conta. A calculadora já escolhe a combinação com menos sobra.
        </p>
      </section>

      <section className="container-page mt-16 max-w-3xl">
        <h2 className="mb-6 font-display text-3xl">Dúvidas sobre chopp para festas</h2>
        <FaqList items={calcFaqs} />
        <Link href="/eventos" className="mt-6 inline-flex items-center gap-2 font-bold text-brand hover:underline">
          Veja a agenda de eventos com Mais Chopp <ArrowIcon />
        </Link>
      </section>

      <CtaBand title="Sua festa merece chopp gelado" text="Mande a data, o local e o número de convidados que a gente monta o orçamento com chopeira instalada." />
    </>
  );
}

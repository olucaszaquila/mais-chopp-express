import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ArrowIcon } from "@/components/icons";
import { ButtonLink, CtaBand, PageHero, WhatsAppButton } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";

const title = "Chopp para Bares e Restaurantes na Baixada Santista";
const description =
  "Distribuidora de chopp para bares, restaurantes, quiosques e casas de show em Itanhaém e região. Brahma, Heineken e Pabst com preço de fábrica e entrega programada.";
const path = "/chopp-para-bares-e-restaurantes";

export const metadata: Metadata = pageMetadata({ title, description, path });

const benefits = [
  {
    title: "Preço de fábrica",
    text: "Comprando direto da distribuidora, sobra mais margem em cada copo servido.",
  },
  {
    title: "Marcas que giram",
    text: "Brahma, Heineken e Pabst: o cliente reconhece e pede de novo.",
  },
  {
    title: "Entrega programada",
    text: "Combine a frequência e o horário de entrega e não fique sem chopp no fim de semana.",
  },
  {
    title: "Atendimento próximo",
    text: "Somos de Itanhaém. Fale com a gente no WhatsApp ou passe na nossa loja, no Centro.",
  },
];

export default function BaresPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: title, description, path })} />
      <PageHero
        crumbs={[{ name: "Bares e restaurantes", path }]}
        eyebrow="Para empresas"
        title="Chopp para bares e restaurantes"
        lead="Abasteça o seu estabelecimento com chopp gelado, marcas reconhecidas e preço de fábrica. Atendemos bares, restaurantes, quiosques, hamburguerias e casas de show em toda a Baixada Santista."
      >
        <ButtonLink href="/pedidos">
          Fazer pedido (CNPJ) <ArrowIcon />
        </ButtonLink>
        <WhatsAppButton variant="outline" message="Olá! Tenho um bar/restaurante e quero conhecer as condições de chopp." label="Falar com um consultor" />
      </PageHero>

      <section className="container-page mt-16">
        <h2 className="font-display text-3xl md:text-4xl">Por que comprar chopp com a Mais Chopp Express</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {benefits.map((b) => (
            <li key={b.title} className="rounded-3xl border border-white/10 bg-ink-soft p-7">
              <h3 className="font-display text-2xl text-brand">{b.title}</h3>
              <p className="mt-2 leading-relaxed text-foam/80">{b.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page prose-chopp mt-16 max-w-3xl">
        <h2>Qual chopp escolher para o seu bar?</h2>
        <p>
          O <strong>chopp Brahma</strong> é o campeão de saída em bares e quiosques: leve, cremoso e com preço que permite
          promoções como happy hour. O <strong>chopp Heineken</strong> funciona muito bem em restaurantes e casas que
          querem um ticket médio maior. Já o <strong>chopp Pabst</strong> é uma ótima segunda torneira para se diferenciar
          da concorrência.
        </p>
        <p>
          Muitos clientes trabalham com duas marcas ao mesmo tempo — uma tradicional e uma premium. Fale com a gente que
          ajudamos a montar o mix ideal para o seu público.
        </p>
        <h2>Como funciona o pedido para empresas</h2>
        <ul>
          <li>Preencha o pedido online com os dados do CNPJ e os barris desejados;</li>
          <li>A mensagem chega pronta no nosso WhatsApp;</li>
          <li>Confirmamos preço, disponibilidade e janela de entrega;</li>
          <li>Entregamos o chopp no seu estabelecimento.</li>
        </ul>
      </section>

      <CtaBand title="Seu bar com chopp gelado e preço de fábrica" />
    </>
  );
}

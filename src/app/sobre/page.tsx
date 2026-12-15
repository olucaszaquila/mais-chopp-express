import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { CtaBand, PageHero } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Sobre a Mais Chopp Express",
  description:
    "Conheça a Mais Chopp Express: distribuidora de chopp de Itanhaém, distribuidor oficial Brahma, Heineken e Pabst, com loja no Centro e entrega com chopeira instalada na região.",
  path: "/sobre",
});

// TODO: substituir pela história real da empresa (ano de fundação, fundadores, diferenciais).
export default function SobrePage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Sobre nós", path: "/sobre" }]}
        eyebrow="Quem somos"
        title="Sobre a Mais Chopp Express"
        lead="Uma distribuidora de chopp de Itanhaém com um objetivo simples: chopp gelado, de marca boa, com preço de fábrica."
      />
      <section className="container-page mt-12 grid items-start gap-12 md:grid-cols-[1fr_auto]">
        <div className="prose-chopp max-w-3xl">
          <h2>Chopp gelado, preço de fábrica</h2>
          <p>
            A Mais Chopp Express nasceu para facilitar a vida de quem vende e de quem serve chopp no litoral. Como
            distribuidor oficial <strong>Brahma, Heineken e Pabst</strong>, levamos o chopp direto da distribuidora para
            bares, restaurantes, quiosques, festas e eventos — sem intermediários e com preço justo.
          </p>
          <h2>Atendimento de perto</h2>
          <p>
            Nossa loja fica na Av. Washington Luiz, 247, no Centro de Itanhaém. Lá você tira dúvidas, combina pedidos e
            retira o seu chopp. Para festas e eventos, saímos de Itanhaém e levamos o chopp com a chopeira instalada em
            toda a região, do litoral sul à Baixada Santista.
          </p>
          <h2>Para quem a gente trabalha</h2>
          <ul>
            <li>Bares, restaurantes, quiosques e casas de show;</li>
            <li>Empresas que fazem confraternizações e eventos;</li>
            <li>Famílias e amigos celebrando aniversários, casamentos e churrascos.</li>
          </ul>
        </div>
        <div className="hidden md:block">
          <Logo size="lg" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}

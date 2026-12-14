import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { PageHero } from "@/components/ui";

// Página pessoal (conteúdo vem do navegador): fora do Google e do sitemap.
export const metadata: Metadata = {
  title: "Carrinho",
  description: "Revise seu pedido de chopp e finalize pelo WhatsApp.",
  alternates: { canonical: "/carrinho" },
  robots: { index: false, follow: true },
};

export default function CarrinhoPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Produtos", path: "/produtos" },
          { name: "Carrinho", path: "/carrinho" },
        ]}
        title="Seu carrinho"
        lead="Revise os itens, preencha os dados e finalize. O pedido abre pronto no nosso WhatsApp."
      />
      <div className="container-page mt-10">
        <CartView />
      </div>
    </>
  );
}

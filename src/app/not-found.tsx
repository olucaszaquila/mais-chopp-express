import type { Metadata } from "next";
import { ButtonLink, WhatsAppButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <p className="font-display text-8xl text-brand">404</p>
      <h1 className="mt-4 font-display text-4xl">Ih, esse barril tá vazio!</h1>
      <p className="mx-auto mt-4 max-w-md text-foam/75">A página que você procura não existe ou mudou de endereço.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Voltar ao início</ButtonLink>
        <WhatsAppButton variant="outline" />
      </div>
    </section>
  );
}

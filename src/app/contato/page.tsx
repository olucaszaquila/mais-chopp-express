import type { Metadata } from "next";
import { ClockIcon, InstagramIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { ButtonLink, PageHero, WhatsAppButton } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contato e Endereço",
  description: `Fale com a Mais Chopp Express pelo WhatsApp ${site.whatsapp.display} ou visite nosso ponto de atendimento na Baixada Santista.`,
  path: "/contato",
});

export default function ContatoPage() {
  const { address, openingHours } = site;
  const card = "flex gap-4 rounded-3xl border border-white/10 bg-ink-soft p-7";
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contato", path: "/contato" }]}
        eyebrow="Fale com a gente"
        title="Contato"
        lead="Pedidos, orçamentos e dúvidas: o jeito mais rápido é o WhatsApp. Também temos atendimento presencial no nosso ponto."
      >
        <WhatsAppButton message="Olá! Vim pelo site da Mais Chopp Express." />
      </PageHero>

      <section className="container-page mt-12 grid gap-5 md:grid-cols-2">
        <h2 className="sr-only">Canais de atendimento</h2>
        <a href={whatsappLink()} rel="noopener" className={`${card} hover:border-brand`}>
          <WhatsAppIcon className="size-8 shrink-0 text-brand" />
          <div>
            <h3 className="font-display text-2xl">WhatsApp</h3>
            <p className="mt-1 text-lg">{site.whatsapp.display}</p>
            <p className="mt-1 text-sm text-foam/65">Pedidos, orçamentos e dúvidas</p>
          </div>
        </a>
        <a href={site.instagram.url} rel="noopener" className={`${card} hover:border-brand`}>
          <InstagramIcon className="size-8 shrink-0 text-brand" />
          <div>
            <h3 className="font-display text-2xl">Instagram</h3>
            <p className="mt-1 text-lg">{site.instagram.handle}</p>
            <p className="mt-1 text-sm text-foam/65">Novidades, eventos e parceiros</p>
          </div>
        </a>

        <div className={card}>
          <PinIcon className="size-8 shrink-0 text-brand" />
          <div>
            <h3 className="font-display text-2xl">Atendimento no local</h3>
            {address ? (
              <>
                <address className="mt-1 text-lg not-italic">
                  {address.street} — {address.neighborhood}
                  <br />
                  {address.city}/{address.state} · CEP {address.postalCode}
                </address>
                {address.mapsUrl && (
                  <div className="mt-4">
                    <ButtonLink href={address.mapsUrl} variant="outline">
                      Ver no Google Maps
                    </ButtonLink>
                  </div>
                )}
              </>
            ) : (
              <p className="mt-1 text-foam/80">Chame no WhatsApp para receber o endereço do nosso ponto de atendimento.</p>
            )}
          </div>
        </div>

        <div className={card}>
          <ClockIcon className="size-8 shrink-0 text-brand" />
          <div>
            <h3 className="font-display text-2xl">Horário</h3>
            <p className="mt-1 text-lg">{openingHours?.label ?? "Consulte nosso horário pelo WhatsApp."}</p>
          </div>
        </div>
      </section>
    </>
  );
}

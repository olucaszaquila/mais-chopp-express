import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon, WhatsAppIcon } from "./icons";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, faqSchema, type Crumb } from "@/lib/schema";
import { whatsappLink } from "@/lib/site";
import type { Faq } from "@/lib/content";

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "dark";
}) {
  const styles = {
    primary: "bg-brand text-ink hover:bg-brand-light",
    outline: "border-2 border-brand text-brand hover:bg-brand hover:text-ink",
    dark: "bg-ink text-brand hover:bg-ink-soft",
  }[variant];
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-extrabold transition ${styles}`;
  const external = href.startsWith("http");
  return external ? (
    <a href={href} className={cls} rel="noopener">
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function WhatsAppButton({ message, label = "Chamar no WhatsApp", variant = "primary" }: { message?: string; label?: string; variant?: "primary" | "outline" | "dark" }) {
  return (
    <ButtonLink href={whatsappLink(message)} variant={variant}>
      <WhatsAppIcon /> {label}
    </ButtonLink>
  );
}

/** Breadcrumb visível + BreadcrumbList em JSON-LD. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Início", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(items)} />
      <nav aria-label="Você está em" className="text-sm text-foam/65">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-foam/90">
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="hover:text-brand">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_top_right,rgba(244,188,33,0.18),transparent_60%)]">
      <div className="container-page py-12 md:py-20">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="mt-8 text-sm font-extrabold uppercase tracking-[0.2em] text-brand">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foam/80">{lead}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, lead }: { eyebrow?: string; title: ReactNode; lead?: string }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-brand">{eyebrow}</p>}
      <h2 className="mt-2 font-display text-3xl leading-tight md:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-foam/75">{lead}</p>}
    </div>
  );
}

/** Lista de perguntas com <details> nativo + FAQPage em JSON-LD. */
export function FaqList({ items, withSchema = true }: { items: Faq[]; withSchema?: boolean }) {
  return (
    <div className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-ink-soft">
      {withSchema && <JsonLd data={faqSchema(items)} />}
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
            <h3>{f.q}</h3>
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-content-center rounded-full bg-brand font-display text-xl text-ink transition group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 leading-relaxed text-foam/80">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  title = "Bora pedir aquele chopp gelado?",
  text = "Fale com a gente no WhatsApp ou monte o pedido da sua empresa em poucos cliques.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="container-page mt-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-brand px-8 py-12 text-ink md:px-14 md:py-16">
        <div aria-hidden="true" className="absolute -right-10 -top-10 size-56 rounded-full bg-brand-light/70" />
        <div className="relative max-w-2xl">
          <h2 className="font-display text-3xl leading-tight md:text-5xl">{title}</h2>
          <p className="mt-4 text-lg font-medium">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton variant="dark" message="Olá! Vim pelo site e quero fazer um pedido de chopp." />
            <Link
              href="/pedidos"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-6 py-3.5 font-extrabold transition hover:bg-ink hover:text-brand"
            >
              Pedido para empresas <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Olá! Vim pelo site da Mais Chopp Express.")}
      rel="noopener"
      aria-label="Falar com a Mais Chopp Express no WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid size-14 place-content-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition hover:scale-105"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}

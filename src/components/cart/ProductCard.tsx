import { formatBRL, type Product } from "@/lib/products";
import { AddToCart } from "./AddToCart";

/** Card de produto (server) com o botão de adicionar (client). */
export function ProductCard({ product: p, headingLevel = "h3" }: { product: Product; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-ink-soft p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-foam/60">{p.brand.style}</p>
          <Heading className="mt-1 font-display text-2xl leading-tight">
            Chopp <span className="text-brand">{p.brand.name}</span>
          </Heading>
        </div>
        <span className="grid size-16 shrink-0 place-content-center rounded-full bg-brand text-center font-display leading-none text-ink">
          <span className="text-2xl">{p.liters}</span>
          <span className="text-xs">litros</span>
        </span>
      </div>
      <p className="mt-3 text-foam/75">Barril de {p.liters} litros</p>
      <p className="mb-5 mt-1 flex-1 font-bold">
        {p.price !== null ? (
          <span className="font-display text-2xl text-brand">{formatBRL(p.price)}</span>
        ) : (
          <span className="text-foam/80">Preço sob consulta</span>
        )}
      </p>
      <AddToCart productId={p.id} productName={p.name} />
    </article>
  );
}

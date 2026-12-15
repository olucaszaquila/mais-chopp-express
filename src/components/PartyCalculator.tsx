"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { cart } from "@/lib/cart";
import { brands, kegSizes } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { CheckIcon, WhatsAppIcon } from "./icons";

type KegPlan = { liters: number; qty: number }[];

/**
 * Combinação de barris que cobre os litros com a menor sobra (e, no empate, menos barris).
 * Força bruta: com 2 ou 3 tamanhos e no máximo algumas dezenas de barris é instantâneo.
 */
export function planKegs(target: number, sizes: readonly number[] = kegSizes): KegPlan {
  const sorted = [...sizes].sort((a, b) => b - a);
  const [big, ...rest] = sorted;
  if (!rest.length) return [{ liters: big, qty: Math.ceil(target / big) }];
  let best: { total: number; count: number; plan: KegPlan } | null = null;

  for (let nBig = 0; nBig <= Math.ceil(target / big); nBig++) {
    const remaining = Math.max(0, target - nBig * big);
    // Para o restante, testa cada tamanho menor isolado (suficiente para 2–3 tamanhos).
    for (const size of rest) {
      const n = Math.ceil(remaining / size);
      const total = nBig * big + n * size;
      const count = nBig + n;
      if (!best || total < best.total || (total === best.total && count < best.count)) {
        best = {
          total,
          count,
          plan: [
            { liters: big, qty: nBig },
            { liters: size, qty: n },
          ].filter((p) => p.qty > 0),
        };
      }
    }
  }
  return best?.plan ?? [];
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Calculadora de litros para festas, com sugestão de barris que vai direto para o carrinho. */
export function PartyCalculator() {
  const id = useId();
  const [guests, setGuests] = useState(50);
  const [hours, setHours] = useState(5);
  const [hot, setHot] = useState(true);
  const [brand, setBrand] = useState(brands[0].slug);
  const [added, setAdded] = useState(false);

  // Base: ~0,25 L/hora por convidado que bebe, +20% em dia quente. Arredonda para múltiplos de 10 L.
  const perPerson = 0.25 * hours * (hot ? 1.2 : 1);
  const liters = Math.ceil((guests * perPerson) / 10) * 10;
  const plan = planKegs(liters);
  const planLiters = plan.reduce((s, p) => s + p.liters * p.qty, 0);
  const brandName = brands.find((b) => b.slug === brand)?.name ?? "";
  const planText = plan.map((p) => `${p.qty}x barril ${p.liters}L`).join(" + ");

  const msg = `Olá! Quero chopp ${brandName} para uma festa com ${guests} convidados, cerca de ${hours}h de duração. A calculadora do site sugeriu ${liters} litros (${planText}).`;

  const addToCart = () => {
    for (const p of plan) cart.add(`${brand}-${p.liters}`, p.qty);
    setAdded(true);
  };

  const field = "mt-3 w-full accent-[var(--color-brand)]";

  return (
    <div className="rounded-3xl border border-brand/40 bg-ink-soft p-7 md:p-10">
      <h2 className="font-display text-3xl text-brand">Quantos litros para a sua festa?</h2>
      <p className="mt-2 text-foam/75">Ajuste os campos e veja na hora os litros e os barris recomendados.</p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-7">
          <div>
            <label htmlFor={`${id}-g`} className="flex justify-between font-bold">
              Convidados que bebem <output className="text-brand">{guests}</output>
            </label>
            <input
              id={`${id}-g`}
              type="range"
              min={10}
              max={500}
              step={5}
              value={guests}
              onChange={(e) => {
                setGuests(Number(e.target.value));
                setAdded(false);
              }}
              className={field}
            />
          </div>
          <div>
            <label htmlFor={`${id}-h`} className="flex justify-between font-bold">
              Duração da festa <output className="text-brand">{hours}h</output>
            </label>
            <input
              id={`${id}-h`}
              type="range"
              min={2}
              max={12}
              value={hours}
              onChange={(e) => {
                setHours(Number(e.target.value));
                setAdded(false);
              }}
              className={field}
            />
          </div>
          <label className="flex items-center gap-3 font-semibold">
            <input
              type="checkbox"
              checked={hot}
              onChange={(e) => {
                setHot(e.target.checked);
                setAdded(false);
              }}
              className="size-5 accent-[var(--color-brand)]"
            />
            Dia quente / festa ao ar livre
          </label>
          <fieldset>
            <legend className="font-bold">Chopp</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {brands.map((b) => (
                <label
                  key={b.slug}
                  className="cursor-pointer rounded-full border border-white/15 px-4 py-2 text-sm font-bold transition has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand"
                >
                  <input
                    type="radio"
                    name={`${id}-brand`}
                    value={b.slug}
                    checked={brand === b.slug}
                    onChange={() => {
                      setBrand(b.slug);
                      setAdded(false);
                    }}
                    className="sr-only"
                  />
                  {b.name}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col justify-center rounded-2xl bg-brand p-7 text-ink">
          <p className="font-bold">Recomendação</p>
          <p className="font-display text-6xl leading-none" aria-live="polite">
            {liters} litros
          </p>
          <p className="mt-2 text-sm font-medium">≈ {perPerson.toFixed(1).replace(".", ",")} L por convidado</p>

          <div className="mt-5 rounded-xl bg-ink/10 p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider">Barris sugeridos · {brandName}</p>
            <ul className="mt-1 font-bold" aria-live="polite">
              {plan.map((p) => (
                <li key={p.liters}>{plural(p.qty, `barril de ${p.liters}L`, `barris de ${p.liters}L`)}</li>
              ))}
            </ul>
            {planLiters > liters && <p className="mt-1 text-xs font-medium">Total de {planLiters} L, com uma pequena folga.</p>}
          </div>

          <button
            type="button"
            onClick={addToCart}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 font-extrabold text-brand transition hover:bg-ink-soft"
          >
            {added ? (
              <>
                <CheckIcon /> Adicionado ao carrinho
              </>
            ) : (
              "Adicionar barris ao carrinho"
            )}
          </button>
          {added ? (
            <Link href="/carrinho" className="mt-3 text-center text-sm font-extrabold underline">
              Ver carrinho e finalizar
            </Link>
          ) : (
            <a href={whatsappLink(msg)} rel="noopener" className="mt-3 inline-flex items-center justify-center gap-2 text-sm font-extrabold underline">
              <WhatsAppIcon className="size-4" /> Ou peça um orçamento no WhatsApp
            </a>
          )}
        </div>
      </div>
      <p className="mt-6 text-xs text-foam/60">Estimativa de referência. Nossa equipe confirma a quantidade ideal para o seu evento.</p>
    </div>
  );
}

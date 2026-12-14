"use client";

import { useId, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/** Calculadora de litros para festas: conteúdo útil que ajuda no SEO ("quantos litros de chopp por pessoa"). */
export function PartyCalculator() {
  const id = useId();
  const [guests, setGuests] = useState(50);
  const [hours, setHours] = useState(5);
  const [hot, setHot] = useState(true);

  // Base: ~0,25 L/hora por convidado que bebe, +20% em dia quente. Arredonda para barris de 10 L.
  const perPerson = 0.25 * hours * (hot ? 1.2 : 1);
  const liters = Math.ceil((guests * perPerson) / 10) * 10;

  const msg = `Olá! Quero chopp para uma festa com ${guests} convidados, cerca de ${hours}h de duração. A calculadora do site sugeriu ${liters} litros.`;

  return (
    <div className="rounded-3xl border border-brand/40 bg-ink-soft p-7 md:p-10">
      <h2 className="font-display text-3xl text-brand">Calculadora de chopp para festa</h2>
      <p className="mt-2 text-foam/75">Descubra quantos litros de chopp você precisa.</p>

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
              onChange={(e) => setGuests(Number(e.target.value))}
              className="mt-3 w-full accent-[var(--color-brand)]"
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
              onChange={(e) => setHours(Number(e.target.value))}
              className="mt-3 w-full accent-[var(--color-brand)]"
            />
          </div>
          <label className="flex items-center gap-3 font-semibold">
            <input type="checkbox" checked={hot} onChange={(e) => setHot(e.target.checked)} className="size-5 accent-[var(--color-brand)]" />
            Dia quente / festa ao ar livre
          </label>
        </div>

        <div className="flex flex-col justify-center rounded-2xl bg-brand p-7 text-ink">
          <p className="font-bold">Recomendação</p>
          <p className="font-display text-6xl leading-none" aria-live="polite">
            {liters} litros
          </p>
          <p className="mt-2 text-sm font-medium">≈ {perPerson.toFixed(1).replace(".", ",")} L por convidado</p>
          <a
            href={whatsappLink(msg)}
            rel="noopener"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 font-extrabold text-brand transition hover:bg-ink-soft"
          >
            <WhatsAppIcon /> Pedir orçamento
          </a>
        </div>
      </div>
      <p className="mt-6 text-xs text-foam/60">Estimativa de referência. Nossa equipe confirma a quantidade ideal para o seu evento.</p>
    </div>
  );
}

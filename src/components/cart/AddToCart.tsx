"use client";

import Link from "next/link";
import { useState } from "react";
import { cart, MAX_QTY, useCart } from "@/lib/cart";
import { CheckIcon } from "../icons";

export function QtyStepper({
  value,
  onChange,
  label,
  min = 1,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  min?: number;
}) {
  const btn =
    "grid size-10 place-content-center rounded-full border border-white/15 text-lg font-extrabold transition hover:border-brand hover:text-brand disabled:opacity-40 disabled:hover:border-white/15 disabled:hover:text-foam";
  return (
    <div className="flex items-center gap-2" role="group" aria-label={label}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Diminuir quantidade">
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={MAX_QTY}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="w-14 rounded-lg border border-white/15 bg-ink py-2 text-center font-bold focus:border-brand focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="Aumentar quantidade">
        +
      </button>
    </div>
  );
}

export function AddToCart({ productId, productName }: { productId: string; productName: string }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { items } = useCart();
  const inCart = items[productId] ?? 0;

  const clamp = (n: number) => Math.max(1, Math.min(MAX_QTY, Math.floor(n) || 1));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <QtyStepper value={qty} onChange={(n) => setQty(clamp(n))} label={`Quantidade de ${productName}`} />
        <button
          type="button"
          onClick={() => {
            cart.add(productId, qty);
            setAdded(true);
            setQty(1);
            window.setTimeout(() => setAdded(false), 2000);
          }}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 font-extrabold text-ink transition hover:bg-brand-light"
        >
          {added ? (
            <>
              <CheckIcon className="size-4" /> Adicionado
            </>
          ) : (
            "Adicionar"
          )}
        </button>
      </div>
      <p className="min-h-5 text-sm text-foam/70" aria-live="polite">
        {inCart > 0 && (
          <>
            {inCart} no carrinho ·{" "}
            <Link href="/carrinho" className="font-bold text-brand hover:underline">
              ver carrinho
            </Link>
          </>
        )}
      </p>
    </div>
  );
}

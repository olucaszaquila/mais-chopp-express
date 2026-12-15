"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Selo "Realizado" para eventos que já passaram. Calculado no navegador para continuar certo
 * sem precisar refazer o build quando a data passa (no HTML estático o selo não aparece).
 */
export function EventStatus({ end, className = "" }: { end: string; className?: string }) {
  const past = useSyncExternalStore(
    subscribe,
    () => Date.now() > new Date(end).getTime(),
    () => false,
  );
  if (!past) return null;
  return <span className={`rounded-full bg-foam/90 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink ${className}`}>Realizado</span>;
}

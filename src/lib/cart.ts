"use client";

import { useSyncExternalStore } from "react";
import { productById, type Product } from "./products";

/**
 * Carrinho no navegador (localStorage), sem backend.
 * Guarda só { id: quantidade }; nome, litros e preço vêm sempre do catálogo,
 * então mudanças no catálogo não deixam dados velhos no carrinho.
 */
export type CartItems = Record<string, number>;
export type CartLine = { product: Product; qty: number };

const KEY = "maischopp:carrinho:v1";
export const MAX_QTY = 99;
const EMPTY: CartItems = Object.freeze({}) as CartItems;

let state: CartItems = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function sanitize(raw: unknown): CartItems {
  if (!raw || typeof raw !== "object") return EMPTY;
  const out: CartItems = {};
  for (const [id, qty] of Object.entries(raw as Record<string, unknown>)) {
    const n = Math.floor(Number(qty));
    if (productById(id) && n > 0) out[id] = Math.min(n, MAX_QTY);
  }
  return out;
}

function read(): CartItems {
  try {
    return sanitize(JSON.parse(localStorage.getItem(KEY) ?? "{}"));
  } catch {
    return EMPTY;
  }
}

function ensureLoaded() {
  if (!loaded && typeof window !== "undefined") {
    state = read();
    loaded = true;
  }
}

function write(next: CartItems) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // modo privado/quota cheia: o carrinho segue funcionando só na memória
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Sincroniza entre abas abertas.
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = read();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => {
  ensureLoaded();
  return state;
};
// No servidor (e na hidratação) o carrinho é vazio, evitando divergência de HTML.
const getServerSnapshot = () => EMPTY;

export const cart = {
  add(id: string, qty = 1) {
    ensureLoaded();
    const current = state[id] ?? 0;
    write({ ...state, [id]: Math.min(current + qty, MAX_QTY) });
  },
  setQty(id: string, qty: number) {
    ensureLoaded();
    const n = Math.max(0, Math.min(Math.floor(qty) || 0, MAX_QTY));
    const next = { ...state };
    if (n === 0) delete next[id];
    else next[id] = n;
    write(next);
  },
  remove(id: string) {
    cart.setQty(id, 0);
  },
  clear() {
    write(EMPTY);
  },
};

export function useCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const lines: CartLine[] = Object.entries(items)
    .map(([id, qty]) => ({ product: productById(id)!, qty }))
    .filter((l) => l.product);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const liters = lines.reduce((s, l) => s + l.qty * l.product.liters, 0);
  const allPriced = lines.length > 0 && lines.every((l) => l.product.price !== null);
  const total = allPriced ? lines.reduce((s, l) => s + l.qty * (l.product.price ?? 0), 0) : null;
  return { items, lines, count, liters, total };
}

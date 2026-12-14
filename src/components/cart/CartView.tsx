"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { cart, useCart } from "@/lib/cart";
import { cities } from "@/lib/content";
import { formatCnpj, isValidCnpj } from "@/lib/cnpj";
import { buildOrderMessage, type OrderCustomer } from "@/lib/order-message";
import { formatBRL } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "../icons";
import { QtyStepper } from "./AddToCart";

const field =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-ink px-4 py-3 text-foam placeholder:text-foam/40 focus:border-brand focus:outline-none";
const label = "text-sm font-bold text-foam/90";

const noop = () => () => {};
/** true só no navegador, depois da hidratação (o carrinho vive no localStorage). */
const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

function Choice({
  name,
  value,
  checked,
  onChange,
  children,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
}) {
  return (
    <label
      className={`flex flex-1 cursor-pointer items-center justify-center rounded-xl border-2 px-4 py-3 text-center font-bold transition has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-brand ${
        checked ? "border-brand bg-brand/10 text-brand" : "border-white/15 hover:border-white/30"
      }`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      {children}
    </label>
  );
}

export function CartView() {
  const hydrated = useHydrated();
  const { lines, liters, total, count } = useCart();
  const [type, setType] = useState<OrderCustomer["type"]>("pj");
  const [delivery, setDelivery] = useState<OrderCustomer["delivery"]>("entrega");
  const [cnpj, setCnpj] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  if (!hydrated) {
    return <div className="h-64 animate-pulse rounded-3xl bg-ink-soft" aria-busy="true" aria-label="Carregando carrinho" />;
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-brand/40 bg-ink-soft p-8 text-center md:p-12">
        <span className="mx-auto grid size-16 place-content-center rounded-full bg-brand text-ink">
          <CheckIcon className="size-8" />
        </span>
        <h2 className="mt-5 font-display text-3xl">Pedido aberto no WhatsApp!</h2>
        <p className="mx-auto mt-3 max-w-md text-foam/80">
          Confira a mensagem e toque em <strong>enviar</strong> no WhatsApp. Nossa equipe confirma preço, disponibilidade e
          horário de entrega.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              cart.clear();
              setSent(false);
            }}
            className="rounded-full bg-brand px-6 py-3 font-extrabold text-ink hover:bg-brand-light"
          >
            Já enviei, esvaziar carrinho
          </button>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="rounded-full border-2 border-white/20 px-6 py-3 font-extrabold hover:border-brand hover:text-brand"
          >
            Voltar ao carrinho
          </button>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="rounded-3xl border border-white/10 bg-ink-soft p-8 text-center md:p-12">
        <h2 className="font-display text-3xl">Seu carrinho está vazio</h2>
        <p className="mt-3 text-foam/75">Escolha seus barris de chopp para montar o pedido.</p>
        <Link
          href="/produtos"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-extrabold text-ink hover:bg-brand-light"
        >
          Ver produtos <ArrowIcon />
        </Link>
      </div>
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    if (type === "pj" && !isValidCnpj(cnpj)) {
      setError("CNPJ inválido. Confira os números digitados.");
      document.getElementById("cnpj")?.focus();
      return;
    }
    setError(null);

    const message = buildOrderMessage(lines, {
      type,
      name: get("nome"),
      cnpj: type === "pj" ? cnpj : undefined,
      contact: type === "pj" ? get("responsavel") : undefined,
      phone: get("telefone"),
      delivery,
      address: delivery === "entrega" ? get("endereco") : undefined,
      city: delivery === "entrega" ? get("cidade") : undefined,
      date: get("data") || undefined,
      needsTap: get("chopeira") === "sim",
      notes: get("obs") || undefined,
    });

    const url = whatsappLink(message);
    // Nova aba mantém o carrinho aberto; se o navegador bloquear, navega na mesma aba.
    const win = window.open(url, "_blank", "noopener");
    if (!win) window.location.href = url;
    setSent(true);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_24rem]">
      {/* ITENS */}
      <section aria-labelledby="itens-titulo">
        <h2 id="itens-titulo" className="font-display text-2xl text-brand">
          Itens ({count})
        </h2>
        <ul className="mt-4 divide-y divide-white/10 rounded-3xl border border-white/10 bg-ink-soft">
          {lines.map(({ product: p, qty }) => (
            <li key={p.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Link href={`/chopp/${p.brand.slug}`} className="font-display text-xl hover:text-brand">
                  {p.name}
                </Link>
                <p className="text-sm text-foam/65">
                  {p.brand.style} · {p.price !== null ? `${formatBRL(p.price)} / barril` : "Preço sob consulta"}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <QtyStepper value={qty} min={1} onChange={(n) => cart.setQty(p.id, Math.max(1, n))} label={`Quantidade de ${p.name}`} />
                <button
                  type="button"
                  onClick={() => cart.remove(p.id)}
                  className="text-sm font-bold text-foam/60 underline-offset-4 hover:text-red-300 hover:underline"
                  aria-label={`Remover ${p.name}`}
                >
                  Remover
                </button>
              </div>
            </li>
          ))}
        </ul>
        <Link href="/produtos" className="mt-4 inline-flex items-center gap-2 font-bold text-brand hover:underline">
          ← Continuar comprando
        </Link>

        {/* DADOS DO PEDIDO */}
        <form id="finalizar" onSubmit={handleSubmit} className="mt-12 space-y-8">
          <h2 className="font-display text-2xl text-brand">Dados para o pedido</h2>

          <fieldset>
            <legend className={label}>Você está comprando como</legend>
            <div className="mt-2 flex gap-3">
              <Choice name="tipo" value="pj" checked={type === "pj"} onChange={() => setType("pj")}>
                Empresa (CNPJ)
              </Choice>
              <Choice name="tipo" value="pf" checked={type === "pf"} onChange={() => setType("pf")}>
                Pessoa física
              </Choice>
            </div>
          </fieldset>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label htmlFor="nome" className={label}>
                {type === "pj" ? "Razão social ou nome fantasia" : "Seu nome"}
              </label>
              <input id="nome" name="nome" required autoComplete={type === "pj" ? "organization" : "name"} className={field} />
            </div>
            {type === "pj" && (
              <>
                <div>
                  <label htmlFor="cnpj" className={label}>
                    CNPJ
                  </label>
                  <input
                    id="cnpj"
                    name="cnpj"
                    required
                    placeholder="00.000.000/0000-00"
                    value={cnpj}
                    onChange={(e) => setCnpj(formatCnpj(e.target.value))}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? "erro-pedido" : undefined}
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="responsavel" className={label}>
                    Nome do responsável
                  </label>
                  <input id="responsavel" name="responsavel" required autoComplete="name" className={field} />
                </div>
              </>
            )}
            <div className="md:col-span-2">
              <label htmlFor="telefone" className={label}>
                Telefone / WhatsApp
              </label>
              <input id="telefone" name="telefone" type="tel" required autoComplete="tel" placeholder="(13) 90000-0000" className={field} />
            </div>
          </div>

          <fieldset>
            <legend className={label}>Como prefere receber?</legend>
            <div className="mt-2 flex gap-3">
              <Choice name="recebimento" value="entrega" checked={delivery === "entrega"} onChange={() => setDelivery("entrega")}>
                Entrega
              </Choice>
              <Choice name="recebimento" value="retirada" checked={delivery === "retirada"} onChange={() => setDelivery("retirada")}>
                Retirar no local
              </Choice>
            </div>
          </fieldset>

          <div className="grid gap-5 md:grid-cols-2">
            {delivery === "entrega" && (
              <>
                <div className="md:col-span-2">
                  <label htmlFor="endereco" className={label}>
                    Endereço de entrega
                  </label>
                  <input id="endereco" name="endereco" required autoComplete="street-address" className={field} />
                </div>
                <div>
                  <label htmlFor="cidade" className={label}>
                    Cidade
                  </label>
                  <select id="cidade" name="cidade" required defaultValue="" className={field}>
                    <option value="" disabled>
                      Selecione
                    </option>
                    {cities.map((c) => (
                      <option key={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </>
            )}
            <div>
              <label htmlFor="data" className={label}>
                Data desejada (opcional)
              </label>
              <input id="data" name="data" type="date" className={`${field} [color-scheme:dark]`} />
            </div>
            <div className="flex items-center gap-3 md:col-span-2">
              <input id="chopeira" name="chopeira" type="checkbox" value="sim" className="size-5 accent-[var(--color-brand)]" />
              <label htmlFor="chopeira" className="font-semibold">
                Preciso de chopeira / equipamento
              </label>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="obs" className={label}>
                Observações (opcional)
              </label>
              <textarea id="obs" name="obs" rows={3} className={field} placeholder="Horário de recebimento, ponto de referência..." />
            </div>
          </div>

          {error && (
            <p id="erro-pedido" role="alert" className="rounded-xl border border-red-400/50 bg-red-500/10 px-4 py-3 font-semibold text-red-200">
              {error}
            </p>
          )}
        </form>
      </section>

      {/* RESUMO */}
      <aside aria-labelledby="resumo-titulo" className="h-fit rounded-3xl border border-white/10 bg-ink-soft p-7 lg:sticky lg:top-24">
        <h2 id="resumo-titulo" className="font-display text-2xl text-brand">
          Resumo do pedido
        </h2>
        <dl className="mt-5 space-y-3">
          <div className="flex justify-between">
            <dt className="text-foam/75">Barris</dt>
            <dd className="font-bold">{count}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-foam/75">Volume total</dt>
            <dd className="font-bold">{liters} litros</dd>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-3 text-lg">
            <dt className="font-bold">Total</dt>
            <dd className="font-display text-2xl text-brand">{total !== null ? formatBRL(total) : "A confirmar"}</dd>
          </div>
        </dl>
        <button
          type="submit"
          form="finalizar"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 text-lg font-extrabold text-ink transition hover:bg-brand-light"
        >
          <WhatsAppIcon /> Finalizar no WhatsApp
        </button>
        <p className="mt-4 text-sm text-foam/65">
          Nenhum pagamento é feito no site. O pedido vai pronto para o nosso WhatsApp e a equipe confirma preço,
          disponibilidade e entrega.
        </p>
      </aside>
    </div>
  );
}

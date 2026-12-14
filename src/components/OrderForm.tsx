"use client";

import { useState, type FormEvent } from "react";
import { brands, cities, kegSizes } from "@/lib/content";
import { formatCnpj, isValidCnpj } from "@/lib/cnpj";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

type Qty = Record<string, number>; // chave: `${slug}-${litros}`

const field =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-ink px-4 py-3 text-foam placeholder:text-foam/40 focus:border-brand focus:outline-none";
const label = "text-sm font-bold text-foam/90";

/**
 * Pedido B2B: valida os dados e abre o WhatsApp com a mensagem pronta.
 * Não armazena nada (sem backend). Para enviar por e-mail/ERP no futuro,
 * troque o handleSubmit por uma Server Action.
 */
export function OrderForm() {
  const [cnpj, setCnpj] = useState("");
  const [qty, setQty] = useState<Qty>({});
  const [error, setError] = useState<string | null>(null);

  const totalLiters = Object.entries(qty).reduce((sum, [k, n]) => sum + Number(k.split("-").pop()) * n, 0);

  function setItem(key: string, value: string) {
    const n = Math.max(0, Math.min(99, Number.parseInt(value || "0", 10) || 0));
    setQty((q) => ({ ...q, [key]: n }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    if (!isValidCnpj(cnpj)) {
      setError("CNPJ inválido. Confira os números digitados.");
      document.getElementById("cnpj")?.focus();
      return;
    }
    const items = Object.entries(qty).filter(([, n]) => n > 0);
    if (items.length === 0) {
      setError("Adicione pelo menos um barril ao pedido.");
      document.getElementById("itens")?.focus();
      return;
    }
    setError(null);

    const lines = items.map(([k, n]) => {
      const liters = k.split("-").pop();
      const slug = k.slice(0, k.lastIndexOf("-"));
      const brand = brands.find((b) => b.slug === slug)?.name ?? slug;
      return `• ${n}x barril ${liters}L — Chopp ${brand}`;
    });

    const date = get("data");
    const message = [
      "*PEDIDO PARA EMPRESA — via site*",
      "",
      `*Empresa:* ${get("empresa")}`,
      `*CNPJ:* ${formatCnpj(cnpj)}`,
      `*Responsável:* ${get("responsavel")}`,
      `*Telefone:* ${get("telefone")}`,
      "",
      "*Itens:*",
      ...lines,
      `*Total:* ${totalLiters} litros`,
      "",
      `*Entrega:* ${get("endereco")} — ${get("cidade")}`,
      date && `*Data desejada:* ${date.split("-").reverse().join("/")}`,
      get("chopeira") === "sim" && "*Precisa de chopeira:* sim",
      get("obs") && `*Observações:* ${get("obs")}`,
    ]
      .filter((l) => l !== false && l !== "")
      .join("\n")
      .replace(/\n{3,}/g, "\n\n");

    window.location.href = whatsappLink(message);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <fieldset className="grid gap-5 md:grid-cols-2">
        <legend className="mb-4 font-display text-2xl text-brand">1. Dados da empresa</legend>
        <div className="md:col-span-2">
          <label htmlFor="empresa" className={label}>
            Razão social ou nome fantasia
          </label>
          <input id="empresa" name="empresa" required autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="cnpj" className={label}>
            CNPJ
          </label>
          <input
            id="cnpj"
            name="cnpj"
            required
            inputMode="text"
            placeholder="00.000.000/0000-00"
            value={cnpj}
            onChange={(e) => setCnpj(formatCnpj(e.target.value))}
            aria-invalid={error?.startsWith("CNPJ") || undefined}
            aria-describedby={error?.startsWith("CNPJ") ? "erro-pedido" : undefined}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="responsavel" className={label}>
            Nome do responsável
          </label>
          <input id="responsavel" name="responsavel" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="telefone" className={label}>
            Telefone / WhatsApp
          </label>
          <input
            id="telefone"
            name="telefone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(13) 90000-0000"
            className={field}
          />
        </div>
      </fieldset>

      <fieldset id="itens" tabIndex={-1} className="focus:outline-none">
        <legend className="mb-4 font-display text-2xl text-brand">2. Escolha os barris</legend>
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-sm">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Chopp
                </th>
                {kegSizes.map((l) => (
                  <th key={l} scope="col" className="px-4 py-3 text-center">
                    Barril {l}L
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {brands.map((b) => (
                <tr key={b.slug}>
                  <th scope="row" className="px-4 py-3 font-display text-xl text-brand">
                    {b.name}
                  </th>
                  {kegSizes.map((l) => {
                    const key = `${b.slug}-${l}`;
                    return (
                      <td key={l} className="px-4 py-3 text-center">
                        <label htmlFor={key} className="sr-only">
                          Quantidade de barris de {l} litros de chopp {b.name}
                        </label>
                        <input
                          id={key}
                          type="number"
                          min={0}
                          max={99}
                          inputMode="numeric"
                          value={qty[key] ?? 0}
                          onChange={(e) => setItem(key, e.target.value)}
                          className="w-20 rounded-lg border border-white/15 bg-ink px-3 py-2 text-center font-bold focus:border-brand focus:outline-none"
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-foam/75" aria-live="polite">
          Total do pedido: <strong className="text-brand">{totalLiters} litros</strong>
        </p>
      </fieldset>

      <fieldset className="grid gap-5 md:grid-cols-2">
        <legend className="mb-4 font-display text-2xl text-brand">3. Entrega</legend>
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
        <div>
          <label htmlFor="data" className={label}>
            Data desejada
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
      </fieldset>

      {error && (
        <p id="erro-pedido" role="alert" className="rounded-xl border border-red-400/50 bg-red-500/10 px-4 py-3 font-semibold text-red-200">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 text-lg font-extrabold text-ink transition hover:bg-brand-light"
        >
          <WhatsAppIcon /> Enviar pedido pelo WhatsApp
        </button>
        <p className="text-sm text-foam/65">Você revisa a mensagem antes de enviar. Preço e disponibilidade são confirmados pela nossa equipe.</p>
      </div>
    </form>
  );
}

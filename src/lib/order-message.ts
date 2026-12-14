import { formatCnpj } from "./cnpj";
import { formatBRL, type Product } from "./products";

export type OrderCustomer = {
  type: "pj" | "pf";
  name: string; // empresa (PJ) ou nome (PF)
  cnpj?: string;
  contact?: string; // responsável (PJ)
  phone: string;
  delivery: "entrega" | "retirada";
  address?: string;
  city?: string;
  date?: string; // AAAA-MM-DD (input type=date)
  needsTap: boolean;
  notes?: string;
};

export type OrderLine = { product: Product; qty: number };

const brDate = (iso: string) => iso.split("-").reverse().join("/");

/** Mensagem formatada para o WhatsApp (negrito com *asteriscos*). */
export function buildOrderMessage(lines: OrderLine[], c: OrderCustomer): string {
  const liters = lines.reduce((s, l) => s + l.qty * l.product.liters, 0);
  const allPriced = lines.every((l) => l.product.price !== null);
  const total = lines.reduce((s, l) => s + l.qty * (l.product.price ?? 0), 0);

  const items = lines.map(({ product: p, qty }) => {
    const price = p.price !== null ? ` — ${formatBRL(p.price * qty)}` : "";
    return `• ${qty}x ${p.name}${price}`;
  });

  const out: (string | false | undefined)[] = [
    `*NOVO PEDIDO — site Mais Chopp Express*`,
    "",
    "*Itens:*",
    ...items,
    `*Total:* ${liters} litros${allPriced ? ` — ${formatBRL(total)}` : ""}`,
    !allPriced && "_Preços a confirmar_",
    "",
    c.type === "pj" ? "*Cliente:* Empresa (CNPJ)" : "*Cliente:* Pessoa física",
    `*${c.type === "pj" ? "Empresa" : "Nome"}:* ${c.name}`,
    c.type === "pj" && c.cnpj && `*CNPJ:* ${formatCnpj(c.cnpj)}`,
    c.type === "pj" && c.contact && `*Responsável:* ${c.contact}`,
    `*Telefone:* ${c.phone}`,
    "",
    c.delivery === "retirada"
      ? "*Recebimento:* Retirada no local"
      : `*Entrega:* ${[c.address, c.city].filter(Boolean).join(" — ")}`,
    c.date && `*Data desejada:* ${brDate(c.date)}`,
    c.needsTap && "*Precisa de chopeira:* sim",
    c.notes && `*Observações:* ${c.notes}`,
  ];

  return out
    .filter((l): l is string => typeof l === "string")
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

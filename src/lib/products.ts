import { brands, kegSizes, type Brand } from "./content";

/**
 * Catálogo de produtos do carrinho.
 *
 * TODO: preencher `price` (em reais, por barril) quando a empresa liberar a tabela.
 * Enquanto for `null`, o site mostra "preço sob consulta" e o total sai só em litros;
 * o valor final é sempre confirmado pela equipe no WhatsApp.
 */
export type Product = {
  id: string;
  brand: Brand;
  name: string;
  liters: number;
  price: number | null;
};

const prices: Record<string, number | null> = {
  // ex.: "brahma-30": 450,
};

export const products: Product[] = brands.flatMap((brand) =>
  kegSizes.map((liters) => {
    const id = `${brand.slug}-${liters}`;
    return {
      id,
      brand,
      name: `Chopp ${brand.name} — barril ${liters}L`,
      liters,
      price: prices[id] ?? null,
    };
  }),
);

export const productById = (id: string) => products.find((p) => p.id === id);

export const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

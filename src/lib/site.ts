/**
 * Fonte única de dados do negócio.
 * Tudo que aparece no site, no JSON-LD (Google) e no sitemap sai daqui.
 *
 * Campos marcados com TODO ainda não foram confirmados com a Mais Chopp Express.
 * Enquanto estiverem `null`, o site simplesmente não exibe aquela informação.
 * Preencher horário, CEP e coordenadas é o que mais melhora o SEO local (Google Maps).
 */

export const site = {
  name: "Mais Chopp Express",
  legalName: null as string | null, // TODO: razão social
  cnpj: null as string | null, // TODO: CNPJ
  shortName: "+Chopp",
  tagline: "Chopp gelado com preço de fábrica",
  description:
    "Distribuidora de chopp em Itanhaém, com entrega e instalação de chopeira em toda a região. Distribuidor oficial Brahma, Heineken e Pabst: chopp gelado com preço de fábrica para bares, restaurantes, festas e eventos.",

  // TODO: confirmar domínio definitivo (pode ser sobrescrito por NEXT_PUBLIC_SITE_URL).
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.maischoppexpress.com.br").replace(/\/$/, ""),

  locale: "pt_BR",

  whatsapp: {
    number: "5513991356058",
    display: "(13) 99135-6058",
  },
  phone: "+55-13-99135-6058",
  email: null as string | null, // TODO: e-mail comercial

  instagram: {
    handle: "@mais_chopp_express",
    url: "https://www.instagram.com/mais_chopp_express/",
  },

  // Ponto comercial (único). Atendimento no balcão e retirada de barris.
  address: {
    street: "Av. Washington Luiz, 247",
    neighborhood: "Centro",
    city: "Itanhaém",
    state: "SP",
    postalCode: null, // TODO: confirmar CEP exato
    lat: null, // TODO: coordenadas do perfil no Google Maps
    lng: null,
  } as {
    street: string;
    neighborhood: string;
    city: string;
    state: "SP";
    postalCode: string | null;
    lat: number | null;
    lng: number | null;
  },

  // TODO: horários reais. Formato schema.org: dias em inglês, horário 24h.
  openingHours: null as null | {
    label: string; // como aparece no site, ex.: "Seg a Sáb, 9h às 22h"
    spec: { days: string[]; opens: string; closes: string }[];
  },

  brands: ["Brahma", "Heineken", "Pabst"] as const,
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp.number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

/** Endereço em uma linha, no formato que o Google Maps entende. */
export const addressLine = () => {
  const a = site.address;
  return `${a.street} - ${a.neighborhood}, ${a.city} - ${a.state}`;
};

export const mapsSearchUrl = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine())}`;
export const mapsDirectionsUrl = () => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addressLine())}`;
export const mapsEmbedUrl = () => `https://www.google.com/maps?q=${encodeURIComponent(addressLine())}&output=embed`;

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;

/** Data da última revisão de conteúdo (usada no sitemap). Atualize ao mudar textos. */
export const CONTENT_UPDATED_AT = "2026-12-15";

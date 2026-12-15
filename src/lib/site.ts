/**
 * Fonte única de dados do negócio.
 * Tudo que aparece no site, no JSON-LD (Google) e no sitemap sai daqui.
 *
 * Campos marcados com TODO ainda não foram confirmados com a Mais Chopp Express.
 * Enquanto estiverem `null`, o site simplesmente não exibe aquela informação.
 * Preencher CEP e coordenadas ajuda ainda mais no SEO local (Google Maps).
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

  // Horário da loja (mesmo do Perfil da Empresa no Google). Mantenha os dois em sincronia.
  openingHours: {
    /** Versão curta (rodapé). */
    label: "Ter a Qui 10h–18h · Sex 10h–19h · Sáb 9h–20h · Dom 9h–14h",
    /** Tabela dia a dia, de segunda a domingo; `null` = fechado. */
    week: [
      { day: "Segunda-feira", hours: null },
      { day: "Terça-feira", hours: "10h às 18h" },
      { day: "Quarta-feira", hours: "10h às 18h" },
      { day: "Quinta-feira", hours: "10h às 18h" },
      { day: "Sexta-feira", hours: "10h às 19h" },
      { day: "Sábado", hours: "9h às 20h" },
      { day: "Domingo", hours: "9h às 14h" },
    ] as { day: string; hours: string | null }[],
    /** Formato schema.org (Google): dias em inglês, horário 24h. */
    spec: [
      { days: ["Tuesday", "Wednesday", "Thursday"], opens: "10:00", closes: "18:00" },
      { days: ["Friday"], opens: "10:00", closes: "19:00" },
      { days: ["Saturday"], opens: "09:00", closes: "20:00" },
      { days: ["Sunday"], opens: "09:00", closes: "14:00" },
    ],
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

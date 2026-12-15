/**
 * Agenda de eventos em que a Mais Chopp Express vai estar com chopp.
 *
 * Para publicar um evento novo, copie um item e ajuste os campos.
 * `example: true` marca eventos de demonstração: a página existe, mas fica fora do Google
 * (noindex, sem dados estruturados de evento e fora do sitemap). Ao cadastrar um evento real,
 * use `example: false` para ele aparecer na busca do Google com data e local.
 *
 * Datas no formato ISO com o fuso de Brasília (-03:00).
 */

export type SiteEvent = {
  slug: string;
  title: string;
  /** Ex.: "Música ao vivo", "Gastronomia". */
  category: string;
  start: string;
  end: string;
  venue: { name: string; street: string; city: string };
  /** Resumo curto: aparece no card da agenda e na descrição do Google. */
  summary: string;
  about: string[];
  highlights: string[];
  /** Slugs de `brands` (content.ts) servidos no evento. */
  taps: string[];
  entry: { free: boolean; label: string };
  organizer: string | null;
  /** Página oficial do evento (ingressos, programação). */
  link: string | null;
  example: boolean;
};

// Agenda de novembro/2026 divulgada no Instagram (post de 30/10/2026). O post só traz cidade, local e datas:
// horários e descrições são estimativas, exceto o Mega Encontro Litoral (dados do Sympla).
export const events: SiteEvent[] = [
  {
    slug: "festival-sabores-do-mundo-santos",
    title: "Festival Sabores do Mundo e Suas Gostosuras",
    category: "Gastronomia",
    start: "2026-10-31T12:00:00-03:00",
    end: "2026-11-02T22:00:00-03:00",
    venue: { name: "Emissário Submarino", street: "Parque Roberto Mário Santini, José Menino", city: "Santos" },
    summary:
      "Três dias de comidas de vários países na orla de Santos, no feriado de Finados, com o chopp gelado da Mais Chopp Express.",
    about: [
      "O Festival Sabores do Mundo e Suas Gostosuras ocupou o Emissário Submarino, um dos cartões-postais de Santos, com barracas de gastronomia de diferentes países, doces e petiscos para todos os gostos.",
      "Foram três dias seguidos, aproveitando o feriado prolongado de Finados. A Mais Chopp Express esteve lá com o ponto de chopp, servindo chopp gelado para acompanhar a comilança.",
    ],
    highlights: ["Gastronomia internacional", "Doces e sobremesas", "Feriado prolongado", "Vista para o mar"],
    taps: ["brahma", "heineken"],
    entry: { free: true, label: "Consulte a organização" },
    organizer: null,
    link: null,
    example: false,
  },
  {
    slug: "mais-chopp-praia-dos-baixos-peruibe",
    title: "Mais Chopp na Praia dos Baixos",
    category: "Praia",
    start: "2026-11-07T12:00:00-03:00",
    end: "2026-11-08T20:00:00-03:00",
    venue: { name: "Praia dos Baixos", street: "Orla da Praia dos Baixos", city: "Peruíbe" },
    summary: "Fim de semana de evento pé na areia na Praia dos Baixos, em Peruíbe, com ponto de chopp da Mais Chopp Express.",
    about: [
      "No fim de semana de 7 e 8 de novembro, a Mais Chopp Express levou as chopeiras para a Praia dos Baixos, em Peruíbe, uma das praias mais tranquilas do litoral sul.",
      "Sábado e domingo de sol, areia e chopp gelado, servido direto da chopeira para quem foi curtir o evento.",
    ],
    highlights: ["Evento pé na areia", "Sábado e domingo", "Chopp direto da chopeira", "Litoral sul"],
    taps: ["brahma"],
    entry: { free: true, label: "Consulte a organização" },
    organizer: null,
    link: null,
    example: false,
  },
  {
    slug: "mais-chopp-em-bertioga",
    title: "Mais Chopp em Bertioga",
    category: "Festa",
    start: "2026-11-27T17:00:00-03:00",
    end: "2026-11-29T22:00:00-03:00",
    venue: { name: "Bertioga", street: "", city: "Bertioga" },
    summary: "Três dias de evento em Bertioga, de sexta a domingo, com o chopp gelado da Mais Chopp Express.",
    about: [
      "No último fim de semana de novembro, a Mais Chopp Express subiu o litoral até Bertioga para três dias de evento, de sexta a domingo.",
      "Foi o maior deslocamento da agenda do mês e mostra que a gente leva chopeira e chopp gelado para qualquer canto da Baixada Santista.",
    ],
    highlights: ["Sexta a domingo", "Clima de pré-temporada", "Chopp gelado", "Litoral norte da Baixada"],
    taps: ["brahma", "heineken"],
    entry: { free: true, label: "Consulte a organização" },
    organizer: null,
    link: null,
    example: false,
  },
  {
    slug: "mega-encontro-litoral-aeroporto-itanhaem",
    title: "Mega Encontro Litoral",
    category: "Automotivo",
    start: "2026-11-29T09:00:00-03:00",
    end: "2026-11-29T22:00:00-03:00",
    venue: { name: "Aeroporto de Itanhaém", street: "Aeroporto Estadual de Itanhaém", city: "Itanhaém" },
    summary:
      "8ª edição do Mega Encontro Litoral, com exposição automotiva e provas de arrancada de 201 m e 402 m no Aeroporto de Itanhaém.",
    about: [
      "O Mega Encontro Litoral chegou à 8ª edição, a quinta no Aeroporto de Itanhaém e a última no local, anunciada pela organização como a despedida do aeroporto.",
      "Foi um dia inteiro de cultura automotiva, das 9h às 22h, com exposição de carros e provas de arrancada de 201 e 402 metros na pista. Em casa, a Mais Chopp Express montou o ponto de chopp para o público acompanhar as provas com um copo gelado na mão.",
    ],
    highlights: ["Exposição automotiva", "Arrancada de 201 m e 402 m", "Das 9h às 22h", "Edição de despedida do aeroporto"],
    taps: ["brahma", "heineken", "pabst"],
    entry: { free: false, label: "Ingresso: R$ 40 (pré-venda) e R$ 50 (2º lote)" },
    organizer: null,
    link: "https://www.sympla.com.br/evento/mega-encontro-litoral/3527474",
    example: false,
  },
];

/** Cartaz da agenda publicado no Instagram, exibido em /eventos. */
export const agendaPoster = {
  src: "/eventos/agenda-novembro-2026.webp",
  width: 748,
  height: 748,
  alt: "Cartaz da agenda de novembro da Mais Chopp Express: Santos (Emissário, Festival Sabores do Mundo e Suas Gostosuras, 31/10, 01/11 e 02/11), Peruíbe (Praia dos Baixos, 07 e 08/11), Bertioga (27, 28 e 29/11) e Aeroporto de Itanhaém (Mega Encontro Litoral, 29/11).",
  postUrl: "https://www.instagram.com/p/DfIR2yblKcz/",
};

/** "Emissário Submarino, Santos" ou só "Bertioga" quando o local é a própria cidade. */
export const venueLabel = (e: SiteEvent) => (e.venue.name === e.venue.city ? e.venue.city : `${e.venue.name}, ${e.venue.city}`);

/** Mais recentes primeiro, como um feed. */
export const sortedEvents = () => [...events].sort((a, b) => b.start.localeCompare(a.start));

export const eventBySlug = (slug: string) => events.find((e) => e.slug === slug);

/** Eventos indexáveis (os de exemplo ficam fora do Google). */
export const publishedEvents = () => events.filter((e) => !e.example);

const tz = "America/Sao_Paulo";
const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("pt-BR", { timeZone: tz, ...opts });

const dayFmt = fmt({ day: "2-digit" });
const monthFmt = fmt({ month: "short" });
const longFmt = fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
const timeFmt = fmt({ hour: "2-digit", minute: "2-digit" });
const dateKey = fmt({ year: "numeric", month: "2-digit", day: "2-digit" });

/** Partes da data para o "bloco de calendário" do card. */
export function dateBadge(iso: string) {
  const d = new Date(iso);
  return { day: dayFmt.format(d), month: monthFmt.format(d).replace(".", "").toUpperCase() };
}

/** "sábado, 19 de dezembro de 2026" ou "16 a 17 de janeiro de 2027" para eventos de vários dias. */
export function formatEventDate(event: SiteEvent) {
  const start = new Date(event.start);
  const end = new Date(event.end);
  // Evento que vira a noite (ex.: réveillon até 3h) conta como um dia só.
  const multiDay = dateKey.format(start) !== dateKey.format(end) && end.getTime() - start.getTime() > 24 * 3600 * 1000;
  if (!multiDay) return longFmt.format(start);
  return `${dayFmt.format(start)} a ${fmt({ day: "2-digit", month: "long", year: "numeric" }).format(end)}`;
}

export function formatEventTime(event: SiteEvent) {
  return `${timeFmt.format(new Date(event.start))} às ${timeFmt.format(new Date(event.end))}`;
}

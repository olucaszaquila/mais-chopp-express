/**
 * Conteúdo editorial: marcas, cidades atendidas e perguntas frequentes.
 * Textos únicos por página evitam conteúdo duplicado (penalizado pelo Google).
 *
 * TODO: confirmar com a Mais Chopp Express quais cidades são realmente atendidas
 * e ajustar as informações operacionais (chopeira, pedido mínimo, prazos).
 */

export type Brand = {
  slug: string;
  name: string;
  style: string;
  headline: string;
  description: string;
  idealFor: string[];
};

export const brands: Brand[] = [
  {
    slug: "brahma",
    name: "Brahma",
    style: "Pilsen",
    headline: "Chopp Brahma na Baixada Santista",
    description:
      "O chopp Brahma é o clássico de boteco: leve, cremoso e fácil de beber. É a escolha mais pedida para bares, quiosques e festas com muita gente, porque agrada praticamente todo mundo e combina com o calor do litoral.",
    idealFor: ["Bares e botecos", "Quiosques de praia", "Churrascos e aniversários", "Festas com público grande"],
  },
  {
    slug: "heineken",
    name: "Heineken",
    style: "Premium Lager puro malte",
    headline: "Chopp Heineken na Baixada Santista",
    description:
      "O chopp Heineken é puro malte, com sabor encorpado e final refrescante. Ideal para quem quer elevar o cardápio do bar ou oferecer uma experiência premium em casamentos, formaturas e eventos corporativos.",
    idealFor: ["Restaurantes", "Casamentos e formaturas", "Eventos corporativos", "Cardápios premium"],
  },
  {
    slug: "pabst",
    name: "Pabst",
    style: "American Lager",
    headline: "Chopp Pabst na Baixada Santista",
    description:
      "O chopp Pabst é uma American Lager leve e de personalidade, ícone da cultura de bar norte-americana. Uma opção diferente na torneira que chama atenção do cliente e ajuda o seu bar a se destacar.",
    idealFor: ["Bares temáticos e hamburguerias", "Casas de show", "Quem quer variar a torneira", "Festas descoladas"],
  },
];

/** TODO: confirmar tamanhos de barril disponíveis por marca. */
export const kegSizes = [30, 50] as const;

export type City = {
  slug: string;
  name: string;
  intro: string;
  areas: string[];
};

export const cities: City[] = [
  {
    slug: "santos",
    name: "Santos",
    intro:
      "Em Santos, levamos chopp gelado para bares da orla, restaurantes, quiosques e festas em toda a cidade — da Ponta da Praia ao Centro Histórico.",
    areas: ["Gonzaga", "Boqueirão", "Ponta da Praia", "Embaré", "Aparecida", "Centro"],
  },
  {
    slug: "sao-vicente",
    name: "São Vicente",
    intro:
      "Em São Vicente, atendemos bares e quiosques da orla do Itararé e do Gonzaguinha, além de aniversários e confraternizações em toda a cidade.",
    areas: ["Itararé", "Gonzaguinha", "Centro", "Vila Valença", "Parque Bitaru"],
  },
  {
    slug: "guaruja",
    name: "Guarujá",
    intro:
      "No Guarujá, o chopp chega gelado para a temporada: quiosques, bares de praia, casas de veraneio e eventos nas principais praias da cidade.",
    areas: ["Pitangueiras", "Enseada", "Astúrias", "Tombo", "Vicente de Carvalho"],
  },
  {
    slug: "praia-grande",
    name: "Praia Grande",
    intro:
      "Em Praia Grande, abastecemos bares, restaurantes e festas ao longo de toda a orla, com entrega combinada para o dia e horário do seu evento.",
    areas: ["Boqueirão", "Guilhermina", "Aviação", "Tupi", "Ocian", "Caiçara"],
  },
  {
    slug: "cubatao",
    name: "Cubatão",
    intro:
      "Em Cubatão, atendemos bares, restaurantes e confraternizações de empresas, com chopp Brahma, Heineken e Pabst direto da distribuidora.",
    areas: ["Centro", "Vila Nova", "Jardim Casqueiro", "Vila Natal"],
  },
  {
    slug: "bertioga",
    name: "Bertioga",
    intro:
      "Em Bertioga, levamos chopp para casas de temporada, condomínios, bares e eventos — perfeito para festas de fim de ano e feriados no litoral.",
    areas: ["Riviera de São Lourenço", "Centro", "Indaiá", "Maitinga"],
  },
  {
    slug: "mongagua",
    name: "Mongaguá",
    intro:
      "Em Mongaguá, atendemos quiosques, bares e festas particulares com chopp gelado e preço de fábrica.",
    areas: ["Centro", "Agenor de Campos", "Vera Cruz", "Itaóca"],
  },
  {
    slug: "itanhaem",
    name: "Itanhaém",
    intro:
      "Em Itanhaém, o chopp vai até o seu bar, restaurante ou evento — de casamentos a aniversários na praia.",
    areas: ["Centro", "Suarão", "Cibratel", "Belas Artes"],
  },
  {
    slug: "peruibe",
    name: "Peruíbe",
    intro:
      "Em Peruíbe, atendemos bares, pousadas e festas com chopp das melhores marcas, combinando a entrega diretamente pelo WhatsApp.",
    areas: ["Centro", "Guaraú", "Oásis", "Stella Maris"],
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Quais marcas de chopp vocês trabalham?",
    a: "Somos distribuidor oficial de chopp Brahma, Heineken e Pabst. Você pode pedir uma marca só ou combinar mais de uma no mesmo pedido.",
  },
  {
    q: "Vocês atendem bares e restaurantes (CNPJ)?",
    a: "Sim. Atendemos bares, restaurantes, quiosques, casas de show e empresas com preço de fábrica e entrega programada. Faça seu pedido pela página de pedidos para empresas ou chame no WhatsApp.",
  },
  {
    q: "Fazem chopp para festas, aniversários e casamentos?",
    a: "Sim. Atendemos eventos particulares e corporativos em toda a Baixada Santista. Informe a data, o local e o número de convidados que ajudamos a calcular a quantidade ideal de chopp.",
  },
  {
    q: "Quantos litros de chopp preciso para minha festa?",
    a: "Uma boa média é de 1 a 1,5 litro por convidado que bebe, para uma festa de 4 a 5 horas. Em dias quentes ou festas mais longas, considere até 2 litros por pessoa. Use a calculadora na página de eventos para ter uma estimativa.",
  },
  {
    q: "Quais cidades vocês atendem?",
    a: "Atendemos a Baixada Santista: Santos, São Vicente, Guarujá, Praia Grande, Cubatão, Bertioga, Mongaguá, Itanhaém e Peruíbe. Confirme disponibilidade de entrega para o seu endereço pelo WhatsApp.",
  },
  {
    q: "Como faço um pedido?",
    a: "Na página de produtos, adicione os barris ao carrinho e clique em finalizar: o pedido abre pronto no nosso WhatsApp, com os itens e os dados de entrega. Não há pagamento no site; nossa equipe confirma preço, disponibilidade e horário com você.",
  },
  {
    q: "Posso retirar o chopp no local?",
    a: "Sim, temos atendimento ao cliente no nosso ponto físico. Fale com a gente pelo WhatsApp para confirmar o horário de retirada.",
  },
];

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

/**
 * Região atendida com entrega e instalação de chopeira (a loja fica só em Itanhaém).
 * Ordem: da mais próxima para a mais distante. TODO: confirmar até onde a entrega vai.
 */
export type City = { slug: string; name: string };

export const cities: City[] = [
  { slug: "itanhaem", name: "Itanhaém" },
  { slug: "peruibe", name: "Peruíbe" },
  { slug: "mongagua", name: "Mongaguá" },
  { slug: "praia-grande", name: "Praia Grande" },
  { slug: "sao-vicente", name: "São Vicente" },
  { slug: "santos", name: "Santos" },
  { slug: "cubatao", name: "Cubatão" },
  { slug: "guaruja", name: "Guarujá" },
  { slug: "bertioga", name: "Bertioga" },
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
    a: "Sim. Atendemos eventos particulares e corporativos em Itanhaém e região, com entrega e instalação da chopeira. Informe a data, o local e o número de convidados que ajudamos a calcular a quantidade ideal de chopp.",
  },
  {
    q: "Quantos litros de chopp preciso para minha festa?",
    a: "Uma boa média é de 1 a 1,5 litro por convidado que bebe, para uma festa de 4 a 5 horas. Em dias quentes ou festas mais longas, considere até 2 litros por pessoa. Use a nossa calculadora de chopp para ter uma estimativa e já sair com a sugestão de barris.",
  },
  {
    q: "Quais cidades vocês atendem?",
    a: "Nossa loja fica em Itanhaém e fazemos entrega e instalação de chopeira em Itanhaém, Peruíbe, Mongaguá, Praia Grande e nas demais cidades da Baixada Santista. Confirme a disponibilidade para o seu endereço pelo WhatsApp.",
  },
  {
    q: "Como faço um pedido?",
    a: "Na página de produtos, adicione os barris ao carrinho e clique em finalizar: o pedido abre pronto no nosso WhatsApp, com os itens e os dados de entrega. Não há pagamento no site; nossa equipe confirma preço, disponibilidade e horário com você.",
  },
  {
    q: "Posso retirar o chopp no local?",
    a: "Sim. Você pode retirar o chopp na nossa loja, na Av. Washington Luiz, 247, Centro de Itanhaém. A loja abre de terça a domingo (segunda fechado): ter a qui das 10h às 18h, sex das 10h às 19h, sáb das 9h às 20h e dom das 9h às 14h.",
  },
];

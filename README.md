# Mais Chopp Express — site

Site institucional com catálogo e pedidos pelo WhatsApp para a **Mais Chopp Express**, distribuidora de chopp em Itanhaém (Baixada Santista), distribuidora oficial de Brahma, Heineken e Pabst. Atende bares e restaurantes (B2B), festas e eventos, com entrega e instalação de chopeira.

É um projeto de portfólio, feito para apresentar à empresa. Está publicado na Vercel (plano Hobby) e ainda não é o site oficial da marca.

## Tecnologias

- **Next.js 16** (App Router, Cache Components e Partial Prerendering)
- **React 19** e **TypeScript**
- **Tailwind CSS v4**
- Sem banco de dados e sem back-end próprio: os pedidos são finalizados no WhatsApp

## Como está hoje

**Páginas**

| Rota | Conteúdo |
| --- | --- |
| `/` | Home com a proposta da marca, o copo de chopp com o logo e os destaques |
| `/produtos` | Catálogo por marca e tamanho de barril |
| `/chopp` e `/chopp/[marca]` | Marcas (Brahma, Heineken, Pabst) e os barris de cada uma |
| `/carrinho` | Revisão do pedido e dados do cliente (fora do Google) |
| `/pedidos` | Página para empresas, com os produtos |
| `/chopp-para-bares-e-restaurantes` | Proposta B2B para bares e restaurantes |
| `/eventos` e `/eventos/[slug]` | Agenda de eventos em que a marca participa |
| `/calculadora-de-chopp` | Calculadora de quantos litros de chopp uma festa precisa |
| `/localizacao` | Endereço, horário de funcionamento e mapa (carregado só quando o visitante pede) |
| `/contato`, `/perguntas-frequentes`, `/sobre` | Contato, dúvidas frequentes e a história da empresa |

**Funcionalidades**

- **Carrinho** salvo no `localStorage`: sobrevive a recarregar a página e sincroniza entre abas.
- **Pedido pelo WhatsApp**: não há checkout no site. "Finalizar no WhatsApp" monta a mensagem com os itens e os dados do cliente e abre a conversa com a empresa. Nada fica salvo em servidor.
- **Validação de CNPJ** para pedidos de pessoa jurídica, já aceitando o formato alfanumérico de 2026.
- **Preços opcionais**: sem preço cadastrado, o produto aparece como "Preço sob consulta".
- **SEO local**: metadados por página, dados estruturados schema.org (loja com endereço e horário, FAQ, eventos, serviços e breadcrumbs), `sitemap.xml`, `robots.txt`, imagem de compartilhamento e manifest.
- **Desempenho**: as páginas são pré-renderizadas no build e o mapa do Google só carrega sob demanda.
- **Mobile**: layout responsivo e menu que fecha ao navegar.

**Conteúdo**

- Endereço, WhatsApp, Instagram e horário de funcionamento são os reais da loja.
- Razão social, CNPJ, e-mail, CEP e coordenadas ainda não foram informados pela empresa. Enquanto estiverem `null` em `src/lib/site.ts`, o site não os exibe.
- O logo é uma recriação tipográfica e o site ainda não tem fotos reais da loja.
- O domínio vem de `NEXT_PUBLIC_SITE_URL`. Sem a variável, o padrão é `https://www.maischoppexpress.com.br`.

## Rodando localmente

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Dados da empresa (WhatsApp, endereço, horário, CNPJ, domínio) | `src/lib/site.ts` |
| Marcas, região de entrega, tamanhos de barril, FAQ | `src/lib/content.ts` |
| Produtos e preços | `src/lib/products.ts` |
| Agenda de eventos (`/eventos`) | `src/lib/events.ts` |
| Mensagem do pedido no WhatsApp | `src/lib/order-message.ts` |
| Carrinho | `src/lib/cart.ts` e `src/components/cart/` |
| Cores e fontes | `src/app/globals.css` (`@theme`) |
| Dados estruturados (schema.org) | `src/lib/schema.ts` |

# Mais Chopp Express — site

Site institucional + pedidos B2B da Mais Chopp Express, distribuidora de chopp na Baixada Santista.
Next.js 16 (App Router, Cache Components), TypeScript e Tailwind v4. Todas as páginas são pré-renderizadas como HTML estático.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Dados da empresa (WhatsApp, endereço, horário, CNPJ, domínio) | `src/lib/site.ts` |
| Marcas, cidades atendidas, tamanhos de barril, FAQ | `src/lib/content.ts` |
| Produtos e preços | `src/lib/products.ts` |
| Cores e fontes | `src/app/globals.css` (`@theme`) |
| Dados estruturados (schema.org) | `src/lib/schema.ts` |

## Pendências (pedir à empresa)

Os campos `null` em `src/lib/site.ts` não aparecem no site enquanto não forem preenchidos.

- [ ] **Endereço do ponto físico** + link do Google Maps (o que mais pesa no SEO local)
- [ ] **Horário de funcionamento**
- [ ] Razão social e CNPJ
- [ ] Domínio definitivo (`NEXT_PUBLIC_SITE_URL`, hoje `https://www.maischoppexpress.com.br`)
- [ ] Logo oficial em vetor (SVG): o logo atual é uma recriação tipográfica
- [ ] Fotos reais (fachada, barris, eventos) para a home e as páginas de serviço
- [ ] Confirmar cidades atendidas, tamanhos de barril, chopeira/equipamento e pedido mínimo
- [ ] História real para a página "Sobre"

## Depois de publicar

1. Cadastrar o site no **Google Search Console** e no **Bing Webmaster Tools**, enviar `/sitemap.xml` e colocar os códigos de verificação em `metadata.verification` (`src/app/layout.tsx`).
2. Criar ou atualizar o **Perfil da Empresa no Google** com o mesmo nome, telefone e endereço do site (NAP consistente) e apontar o site para ele.
3. Pôr o link do site na bio do Instagram e no Linktree.
4. Validar os dados estruturados em https://search.google.com/test/rich-results.
5. Rodar o PageSpeed Insights na URL publicada.

## Produtos, carrinho e pedidos

- Catálogo: `src/lib/products.ts` (marca × tamanho de barril). Preencha `prices` para exibir preço e total em R$; sem preço, aparece "Preço sob consulta".
- Carrinho: `src/lib/cart.ts`, salvo no `localStorage` do navegador (sobrevive a recarregar a página e sincroniza entre abas).
- Páginas: `/produtos` (catálogo), `/carrinho` (revisão + dados do cliente, fora do Google), `/pedidos` (landing B2B com os produtos) e os barris de cada marca em `/chopp/[marca]`.
- Não há checkout no site: "Finalizar no WhatsApp" monta a mensagem (`src/lib/order-message.ts`) e abre a conversa com a empresa. Para PJ, o CNPJ é validado (aceita o formato alfanumérico de 2026). Nada é armazenado no servidor.
- Para gravar pedidos (e-mail, planilha, ERP) no futuro, troque o `handleSubmit` de `src/components/cart/CartView.tsx` por uma Server Action.

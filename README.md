# LUME — E-commerce de Moda Feminina Minimalista

Sistema web construído em **Next.js 15** (App Router + TypeScript + Tailwind CSS v4) a partir das telas geradas no Google Stitch. Fluxo de compra completo, responsivo para desktop e mobile, pronto para deploy na Vercel.

## Fluxo

Home → Catálogo (`/catalogo`) → Produto (`/produto/[slug]`) → Sacola (`/sacola`) → Checkout (`/checkout`) → Pedido Confirmado (`/pedido-confirmado`)

- **Carrinho funcional**: React Context + `localStorage` (persiste entre sessões), badge no header em tempo real.
- **Checkout**: validação de e-mail/CPF/CEP/cartão, opção Pix com 5% de desconto, gera número de pedido e limpa o carrinho (pagamento simulado — sem gateway real).
- **Catálogo**: 17 produtos com filtro por categoria (Linho, Algodão, Alfaiataria, Seda, Acessórios).
- **Design system**: tokens do `lume/DESIGN.md` portados para o tema do Tailwind (cores Material 3, Playfair Display + Montserrat via `next/font`, espaçamentos em escala 8px).
- **Imagens**: todas baixadas do Stitch para `public/images` e servidas via `next/image`.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy na Vercel

1. Suba o repositório para o GitHub (`git push`).
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório — a Vercel detecta Next.js automaticamente, sem configuração extra.
3. Ou via CLI: `npx vercel`.

## Estrutura

```
app/            páginas (App Router)
components/     Header, Footer, ProductCard, ProductDetail, CartContext...
lib/products.ts catálogo de produtos (dados estáticos tipados)
public/images/  fotos dos produtos
scripts/        script de download das imagens originais
```

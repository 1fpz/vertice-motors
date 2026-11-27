# Vértice Motors

Site institucional e catálogo de uma curadoria de carros de performance em São Paulo. O projeto foi construído como uma aplicação real, não como protótipo: navegação, filtros, favoritos, comparativo, financiamento, test drive, avaliação de usados, contato, QR Code e WhatsApp funcionam de ponta a ponta.

## O que está incluído

- **Home editorial** com hero, acervo em destaque, manifesto, prova social, financiamento e visita ao showroom.
- **Estoque** com busca, filtros por marca/carroceria/combustível/faixa de preço/ano/km, ordenação e estado sincronizado na URL.
- **Página de veículo** com galeria, lightbox, ficha técnica, itens de série, financiamento estimado, test drive e carros relacionados.
- **Favoritos** persistidos em `localStorage` e **comparativo de até 3 carros** em drawer lateral.
- **Simulador de financiamento** com tabela Price, entrada, prazo, taxa e tabela completa de amortização.
- **Venda seu carro** em wizard de três etapas, com validação e envio da avaliação pelo WhatsApp.
- **Contato** com formulário validado, canais diretos, QR Code para o WhatsApp, mapa OpenStreetMap e FAQ.
- **Sobre**, **Política de Privacidade** e **404** com identidade consistente.
- **SEO** por rota: title, description, canonical, Open Graph, Twitter Card, JSON-LD, `sitemap.xml` e `robots.txt`.
- **Acessibilidade**: navegação por teclado, foco visível, diálogos nativos, skip link, labels reais e anúncio de mudança de rota.
- **Performance**: rotas com lazy loading, imagens WebP responsivas em três larguras, placeholders LQIP e fontes locais.

## Stack

- React 19 + TypeScript 6
- Vite 8
- Tailwind CSS 4
- React Router 7
- Zod 4 para validação dos dados do acervo
- lucide-react, qrcode.react e fontsource
- Vitest para testes de lógica
- Sharp para o pipeline de imagens

## Requisitos

- Node.js 22.12 ou superior
- npm 10 ou superior

## Rodando localmente

```bash
npm install
cp .env.example .env
npm run dev
```

O site abre em `http://localhost:5173`.

No Windows, use `Copy-Item .env.example .env` se preferir.

## Variáveis de ambiente

| Variável               | Padrão                         | Para que serve                                                                                                 |
| ---------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `VITE_WHATSAPP_NUMBER` | `5511999999999`                | Número do WhatsApp em formato internacional, apenas dígitos. Usado em todos os CTAs, formulários e no QR Code. |
| `VITE_SITE_URL`        | `https://verticemotors.com.br` | URL pública usada em canonical, Open Graph, sitemap e QR Code.                                                 |
| `VITE_BASE`            | `/`                            | Caminho base do build. Use `/nome-do-repo/` em GitHub Pages de projeto.                                        |
| `SITE_URL`             | valor de `VITE_SITE_URL`       | Sobrescreve apenas a URL do sitemap no pós-build, quando necessário.                                           |

**Antes de publicar, troque o número de WhatsApp.** O valor padrão é um placeholder.

## Scripts

| Comando                | Descrição                                                                     |
| ---------------------- | ----------------------------------------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento com HMR.                                          |
| `npm run build`        | Typecheck, build de produção e geração de sitemap, `404.html` e `_redirects`. |
| `npm run preview`      | Preview local do build de produção.                                           |
| `npm run typecheck`    | Verificação de tipos sem emitir arquivos.                                     |
| `npm run lint`         | ESLint em todo o projeto.                                                     |
| `npm run test`         | Testes unitários com Vitest.                                                  |
| `npm run test:watch`   | Testes em modo watch.                                                         |
| `npm run format`       | Prettier com plugin de ordenação de classes Tailwind.                         |
| `npm run format:check` | Confere a formatação sem alterar arquivos.                                    |
| `npm run images`       | Regenera as imagens responsivas a partir de `.tmp-shots`.                     |
| `npm run check`        | Typecheck, lint, testes e build em sequência.                                 |

## Estrutura

```text
src/
  components/      UI, layout, veículos, financiamento e seções da home
  config/          dados institucionais, endereço, canais e navegação
  context/         favoritos, comparativo e toasts
  data/            acervo em JSON, helpers e placeholders de imagem
  hooks/           hooks compartilhados
  lib/             filtros, financiamento, WhatsApp, SEO, schema.org e storage
  pages/           rotas da aplicação
  styles/          tema Tailwind, utilitários e animações
  types/           contratos e schema Zod do acervo
public/
  media/           imagens WebP otimizadas, versionadas
scripts/
  optimize-images.mjs
  postbuild.mjs
```

## Editando o acervo

Os veículos ficam em `src/data/vehicles.json` e são validados por Zod em tempo de execução. Cada item precisa de:

- `id` e `slug` únicos;
- dados técnicos e comerciais;
- pelo menos uma imagem em `images[]`, com `base` e `alt`;
- `summary`, `description`, `features` e `warranty`.

O build falha de forma intencional se houver slug duplicado ou imagem ausente em `public/media`.

### Imagens

As fotos finais ficam em `public/media` e são commitadas. Para regenerar:

1. Coloque os originais em `.tmp-shots` (pasta ignorada pelo Git).
2. Ajuste o mapa `assets` em `scripts/optimize-images.mjs`.
3. Rode `npm run images`.

O script gera as larguras 560, 1120 e 1800 px em WebP, atualiza os placeholders LQIP e recria `public/og-cover.jpg`.

## Deploy

O resultado é um SPA estático em `dist`.

- **Netlify**: publique `dist`. O `_redirects` gerado já faz o fallback para `index.html`.
- **Vercel**: framework Vite, build `npm run build`, output `dist`. Configure um rewrite de todas as rotas para `index.html`.
- **Cloudflare Pages**: build `npm run build`, output `dist`; o `404.html` cobre as rotas profundas.
- **GitHub Pages**: o workflow em `.github/workflows/deploy.yml` publica automaticamente a branch `main`. Habilite Pages com source **GitHub Actions** nas configurações do repositório. O workflow calcula `VITE_BASE` e `VITE_SITE_URL` para Pages de projeto e para sites de usuário/organização.

Em qualquer provedor, configure `VITE_WHATSAPP_NUMBER` e `VITE_SITE_URL` no ambiente de build.

## Qualidade

- `npx tsc --noEmit` limpo
- ESLint limpo
- 27 testes cobrindo financiamento, filtros/URL e mensagens de WhatsApp
- QA de interação em Chromium cobrindo rotas, filtros desktop/mobile, favoritos, comparativo, test drive, contato, wizard de avaliação, menu mobile e simulador
- Revisão visual em desktop, tablet e mobile, incluindo 320 px

## Créditos

Fotografia de veículos: Unsplash. O acervo, a marca, os textos, preços e dados institucionais são fictícios e foram criados para esta demonstração.

---

© Vértice Motors. Projeto de demonstração.

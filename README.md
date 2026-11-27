<p align="center">
  <img src="docs/banner.webp" alt="Vértice Motors — curadoria de carros de performance em São Paulo" width="1200" />
</p>

<p align="center">
  <a href="https://github.com/1fpz/vertice-motors/actions/workflows/ci.yml"><img src="https://github.com/1fpz/vertice-motors/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI" /></a>
  <img src="https://img.shields.io/badge/React-19-121210?logo=react&logoColor=f4f1ea" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6-121210?logo=typescript&logoColor=f4f1ea" alt="TypeScript 6" />
  <img src="https://img.shields.io/badge/Vite-8-121210?logo=vite&logoColor=f4f1ea" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-121210?logo=tailwindcss&logoColor=f4f1ea" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/testes-27%2F27-e64a19" alt="27 testes" />
</p>

<p align="center">
  <strong>Curadoria de carros de performance e coleção em São Paulo.</strong><br />
  Site institucional e catálogo interativo, construído como produto real — não como protótipo.
</p>

<p align="center">
  <a href="#visão-geral">Visão geral</a> ·
  <a href="#telas">Telas</a> ·
  <a href="#stack">Stack</a> ·
  <a href="#rodando-localmente">Rodando localmente</a> ·
  <a href="#arquitetura">Arquitetura</a> ·
  <a href="#qualidade">Qualidade</a> ·
  <a href="#deploy">Deploy</a>
</p>

---

## Visão geral

A **Vértice Motors** é uma marca fictícia de curadoria de carros de performance criada para demonstrar como um site de concessionária premium pode ser: editorial, rápido, acessível e funcional de ponta a ponta.

O projeto cobre a jornada completa de um cliente — descoberta, comparação, simulação, contato e avaliação do usado — com identidade visual própria, conteúdo em português e integração real com WhatsApp. Todos os fluxos funcionam: não há botões decorativos.

> **Demonstração:** marca, acervo, preços, depoimentos e dados institucionais são fictícios. Antes de publicar, substitua o número de WhatsApp placeholder em `VITE_WHATSAPP_NUMBER`.

### O que o site resolve

| Área           | Experiência                                                                                  |
| -------------- | -------------------------------------------------------------------------------------------- |
| **Descoberta** | Home editorial com hero, acervo em destaque, manifesto, prova social e convite à visita.     |
| **Escolha**    | Estoque com busca e filtros sincronizados na URL, ordenação e favoritos persistidos.         |
| **Decisão**    | Comparativo de até 3 carros, ficha técnica completa, galeria com lightbox e simulador Price. |
| **Contato**    | WhatsApp contextual em cada veículo, formulário validado, QR Code, mapa e FAQ.               |
| **Conversão**  | Test drive com mensagem pronta e wizard de avaliação do usado em três etapas.                |

---

## Telas

Capturas reais da aplicação em execução.

<p align="center">
  <img src="docs/screenshots/home-desktop.webp" alt="Página inicial da Vértice Motors em desktop" width="100%" />
</p>

| Estoque                                                         | Detalhe do veículo                                           |
| --------------------------------------------------------------- | ------------------------------------------------------------ |
| ![Estoque com filtros](docs/screenshots/inventory-desktop.webp) | ![Página do Audi RS7](docs/screenshots/vehicle-desktop.webp) |

| Financiamento                                                          | Contato                                                               |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------- |
| ![Simulador de financiamento](docs/screenshots/financing-desktop.webp) | ![Canais de contato e QR Code](docs/screenshots/contact-desktop.webp) |

<p align="center">
  <img src="docs/screenshots/home-mobile.webp" alt="Home no celular" width="190" />
  <img src="docs/screenshots/inventory-mobile.webp" alt="Estoque no celular" width="190" />
  <img src="docs/screenshots/vehicle-mobile.webp" alt="Veículo no celular" width="190" />
  <img src="docs/screenshots/contact-mobile.webp" alt="Contato no celular" width="190" />
</p>

<p align="center"><sub>Desktop em 1440 px · Mobile em 390 px · Tema claro editorial com acento queimado</sub></p>

---

## Funcionalidades

### Catálogo e descoberta

- **12 veículos** com dados técnicos, comerciais e editoriais em `src/data/vehicles.json`.
- Busca por marca, modelo e versão.
- Filtros de marca, carroceria, combustível, câmbio, faixa de preço, ano e quilometragem.
- Ordenação por relevância, preço, ano e km.
- **Estado dos filtros na URL** — links compartilháveis e navegação com voltar/avançar.
- Favoritos em `localStorage`, com contador no header e página dedicada.
- **Comparativo de até 3 carros** em drawer lateral, com destaque das diferenças.

### Página do veículo

- Galeria responsiva com lightbox, navegação por teclado e miniaturas.
- Ficha técnica, itens de série, garantia e histórico de procedência.
- Financiamento estimado com entrada e prazo ajustáveis.
- CTAs de WhatsApp com mensagem pré-preenchida por veículo.
- Test drive e carros relacionados.

### Financiamento

- Simulador com **Tabela Price**: valor do veículo, entrada, prazo e taxa.
- Cálculo de parcela, total pago, juros e percentual financiado.
- Tabela completa de amortização, com juros e principal mês a mês.
- Layout que não estoura a largura em telas de 320 px.

### Contato e conversão

- Formulário com validação e envio estruturado para o WhatsApp.
- QR Code do WhatsApp com download em PNG.
- Mapa OpenStreetMap incorporado, endereço, horários e canais diretos.
- FAQ com acordeão acessível.
- **Venda seu carro** em wizard de três etapas, com validação por etapa e revisão antes do envio.
- Botão flutuante de WhatsApp em todas as páginas.

### Fundação técnica

- **SEO por rota**: title, description, canonical, Open Graph, Twitter Card e JSON-LD (`AutoDealer`, `Vehicle`, `FAQPage`, `BreadcrumbList`).
- `sitemap.xml`, `robots.txt` e `404.html` gerados no pós-build.
- Rotas com **lazy loading** e fallback de carregamento.
- Imagens **WebP responsivas** em três larguras, com LQIP e `srcset`.
- Fontes locais via Fontsource — sem requisições a terceiros.
- Acessibilidade: skip link, foco visível, diálogos nativos, labels reais, navegação por teclado e anúncio de mudança de rota.
- `prefers-reduced-motion`, contraste e áreas de toque revisadas.

---

## Stack

| Camada    | Escolha                         | Por quê                                                          |
| --------- | ------------------------------- | ---------------------------------------------------------------- |
| UI        | **React 19** + **TypeScript 6** | Componentes previsíveis e contratos explícitos.                  |
| Build     | **Vite 8**                      | Dev server instantâneo e build enxuto.                           |
| Estilo    | **Tailwind CSS 4**              | Tokens de design consistentes sem CSS morto.                     |
| Rotas     | **React Router 7**              | SPA com URLs reais e deep links.                                 |
| Dados     | **Zod 4**                       | O acervo é validado em runtime; erro de conteúdo quebra o build. |
| Ícones    | **lucide-react**                | Ícones consistentes e leves.                                     |
| QR Code   | **qrcode.react**                | Geração local, sem serviço externo.                              |
| Fontes    | **Fontsource**                  | Manrope, Instrument Serif e JetBrains Mono servidas localmente.  |
| Testes    | **Vitest**                      | Testes rápidos de regras de negócio.                             |
| Imagens   | **Sharp**                       | Pipeline reproduzível de WebP responsivo.                        |
| Qualidade | **ESLint 10** + **Prettier 3**  | Padrão único, inclusive ordenação de classes Tailwind.           |

---

## Rodando localmente

**Requisitos:** Node.js **22.12+** e npm 10+.

```bash
git clone https://github.com/1fpz/vertice-motors.git
cd vertice-motors
npm install
cp .env.example .env
npm run dev
```

No Windows (PowerShell), use `Copy-Item .env.example .env`.

O site abre em **http://localhost:5173**.

### Variáveis de ambiente

| Variável               | Padrão                         | Descrição                                                                                                       |
| ---------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `VITE_WHATSAPP_NUMBER` | `5511999999999`                | WhatsApp em formato internacional, só dígitos. Alimenta todos os CTAs, formulários, QR Code e o número exibido. |
| `VITE_SITE_URL`        | `https://verticemotors.com.br` | URL pública usada em canonical, Open Graph, sitemap e QR Code.                                                  |
| `VITE_BASE`            | `/`                            | Caminho base do build. Use `/nome-do-repo/` em GitHub Pages de projeto.                                         |
| `SITE_URL`             | valor de `VITE_SITE_URL`       | Sobrescreve apenas a URL do sitemap no pós-build.                                                               |

> O número padrão é um **placeholder**. Troque antes de qualquer publicação real.

### Scripts

| Comando                | O que faz                                                                           |
| ---------------------- | ----------------------------------------------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento com HMR.                                                |
| `npm run build`        | Typecheck, build de produção e geração de `sitemap.xml`, `404.html` e `_redirects`. |
| `npm run preview`      | Preview local do build.                                                             |
| `npm run typecheck`    | `tsc --noEmit`.                                                                     |
| `npm run lint`         | ESLint em todo o projeto.                                                           |
| `npm test`             | Vitest em modo watch.                                                               |
| `npm test -- --run`    | Vitest uma vez, ideal para CI.                                                      |
| `npm run format`       | Prettier em todo o projeto.                                                         |
| `npm run format:check` | Confere a formatação sem alterar arquivos.                                          |
| `npm run images`       | Regenera as imagens responsivas a partir de `.tmp-shots`.                           |
| `npm run check`        | Typecheck, lint, testes e build em sequência.                                       |

---

## Arquitetura

```text
src/
  components/
    finance/       simulador compacto e tabela de amortização
    home/          seções editoriais da home
    layout/        header, menu mobile, footer e WhatsApp flutuante
    ui/            design system (botões, diálogos, imagens, formulários)
    vehicle/       cards, galeria, comparativo e favoritos
  config/          dados institucionais, navegação e canais
  context/         favoritos, comparativo e toasts
  data/            acervo JSON, seletores e placeholders LQIP
  hooks/           hooks compartilhados
  lib/             filtros, Price, WhatsApp, SEO, schema.org, storage
  pages/           uma página por rota
  styles/          tokens Tailwind, utilitários e animações
  types/           contratos e schema Zod
public/
  media/           imagens WebP otimizadas (versionadas)
scripts/
  optimize-images.mjs   pipeline Sharp
  postbuild.mjs         validação do acervo + sitemap + fallbacks
docs/
  banner.webp
  screenshots/
```

### Rotas

| Rota               | Página                     |
| ------------------ | -------------------------- |
| `/`                | Home                       |
| `/estoque`         | Estoque com filtros        |
| `/estoque/:slug`   | Detalhe do veículo         |
| `/financiamento`   | Simulador de financiamento |
| `/venda-seu-carro` | Avaliação do usado         |
| `/sobre`           | Institucional              |
| `/contato`         | Contato, QR Code e mapa    |
| `/favoritos`       | Lista de favoritos         |
| `/privacidade`     | Política de privacidade    |
| `*`                | 404 com rotas alternativas |

### Decisões de projeto

- **Editorial em vez de “template de concessionária”.** Paleta bone/ink, tipografia com serifa itálica de acento, labels monoespaçadas, grid assimétrico e textura de grão sutil.
- **Conteúdo como dado.** O acervo é JSON validado por Zod; a UI não conhece veículos específicos.
- **Estado compartilhável.** Filtros vivem na URL; favoritos e comparativo sobrevivem ao reload.
- **Sem backend.** Formulários montam mensagens estruturadas para o WhatsApp, o que mantém o projeto 100% estático e fácil de publicar.
- **Zero dependência de fontes externas.** Tudo é servido do próprio domínio.

---

## Acervo e imagens

Os veículos ficam em `src/data/vehicles.json` e são validados por `vehicleListSchema` no carregamento do módulo. Cada item precisa de:

- `id` e `slug` únicos;
- dados técnicos e comerciais;
- pelo menos uma imagem em `images[]`, com `base` e `alt` descritivo;
- `summary`, `description`, `features` e `warranty`.

O build **falha de propósito** se houver slug duplicado ou imagem ausente em `public/media`, evitando publicação com conteúdo quebrado.

### Pipeline de imagens

As fotos finais em `public/media` são versionadas, então o site roda sem depender do pipeline. Para regenerar:

1. Coloque os originais em `.tmp-shots` (ignorado pelo Git).
2. Ajuste o mapa `assets` em `scripts/optimize-images.mjs`.
3. Rode `npm run images`.

O script gera WebP em **560, 1120 e 1800 px**, atualiza os placeholders LQIP e recria `public/og-cover.jpg`.

---

## Qualidade

| Verificação      | Resultado                                                         |
| ---------------- | ----------------------------------------------------------------- |
| TypeScript       | `tsc --noEmit` limpo                                              |
| ESLint           | limpo, sem avisos                                                 |
| Testes unitários | **27/27** — financiamento (8), filtros/URL (13), WhatsApp (6)     |
| QA de interação  | **9/9** cenários em Chromium, sem erros de console                |
| Responsivo       | 320, 390, 768, 1024 e 1440 px sem overflow                        |
| Acessibilidade   | navegação por teclado, foco visível, diálogos nativos e skip link |
| Build            | produção validada, inclusive com base path `/vertice-motors/`     |

O QA cobre rotas, filtros desktop/mobile, favoritos, comparativo, test drive, formulário de contato, wizard de avaliação, menu mobile e simulador.

```bash
npm run check   # typecheck + lint + testes + build
```

---

## Deploy

O projeto é uma SPA estática: o build sai em `dist`.

### Vercel (recomendado)

O repositório já inclui `vercel.json` com rewrite para `index.html`, cache imutável para assets e headers de segurança.

1. Importe `1fpz/vertice-motors` na Vercel.
2. O preset **Vite** é detectado automaticamente (`npm run build` → `dist`).
3. Configure as variáveis de produção:
   - `VITE_WHATSAPP_NUMBER`
   - `VITE_SITE_URL` (ex.: `https://seu-projeto.vercel.app`)
4. Faça o deploy.

Via CLI:

```bash
npm i -g vercel
vercel
vercel --prod
```

### GitHub Pages

O workflow `.github/workflows/deploy.yml` está disponível para execução manual, para não falhar em repositórios que ainda não ativaram o Pages.

1. Em **Settings → Pages**, selecione source **GitHub Actions**.
2. Opcional: defina `VITE_WHATSAPP_NUMBER` em **Settings → Secrets and variables → Actions → Variables**.
3. Em **Actions → Deploy to GitHub Pages → Run workflow**.
4. O workflow calcula `VITE_BASE` e `VITE_SITE_URL` para Pages de projeto ou de organização.

### Outros provedores

| Provedor                   | Configuração                                                                 |
| -------------------------- | ---------------------------------------------------------------------------- |
| **Netlify**                | Build `npm run build`, publish `dist`. O `_redirects` gerado cobre as rotas. |
| **Cloudflare Pages**       | Build `npm run build`, output `dist`. O `404.html` cobre deep links.         |
| **Qualquer host estático** | Publique `dist` e redirecione rotas desconhecidas para `index.html`.         |

Em qualquer ambiente, configure `VITE_WHATSAPP_NUMBER` e `VITE_SITE_URL` no build.

---

## Créditos

- Fotografia: [Unsplash](https://unsplash.com).
- Tipografia: [Manrope](https://fonts.google.com/specimen/Manrope), [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) e [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), via [Fontsource](https://fontsource.org).
- Ícones: [Lucide](https://lucide.dev).
- QR Code: [qrcode.react](https://github.com/zpao/qrcode.react).

---

<p align="center">
  <sub>Vértice Motors · Projeto de demonstração · São Paulo, Brasil</sub><br />
  <sub>Marca, acervo e conteúdo fictícios. Nenhum veículo está à venda.</sub>
</p>

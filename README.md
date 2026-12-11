# Lab Creation

Site institucional e catálogo digital em português do Brasil. A experiência usa fotografias macro ilustrativas geradas para o projeto, tipografia local e animações que respeitam as preferências do visitante.

## Executar

Requisitos: Node.js 20.19+, 22.12+ ou versão LTS posterior e npm. Execute a partir da raiz do projeto.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

O Vite imprime a URL local. Para os testes Playwright, instale o Chromium com `npx playwright install chromium` e execute `npm run test:browser`. Em um ambiente com Chrome já instalado, defina `LAB_CHROME` com o caminho do executável antes de executar os testes.

## Estrutura

- `src/config/company.js` reúne os dados comerciais, o logotipo, os links e os textos de SEO por página.
- `src/data/products.js` define as categorias confirmadas e os produtos. `src/data/solutions.js` define os contextos de aplicação.
- `src/pages/` e `src/sections/` organizam rotas e seções editoriais.
- `src/components/` contém layout, animações, ações, formulário e galeria.
- `public/images/` contém imagens locais em WebP.
- `vite.config.js` gera as páginas estáticas com metadados, o sitemap e o robots.txt.

O site usa React, Vite, React Router DOM, GSAP com ScrollTrigger, Framer Motion, Lucide e Canvas 2D. O formulário cria a mensagem na aba do visitante e abre o WhatsApp oficial.

## Cadastrar produtos

Preencha `products` com um objeto por produto aprovado. Campos básicos:

- `slug` — identificador único, em minúsculas, sem acentos, com palavras separadas por hífens.
- `name` — nome comercial aprovado.
- `category` — ID existente em `categories`.
- `summary` e `description` — resumo e descrição aprovados.
- `images` — lista de objetos com `src`, `alt`, `width` e `height`. Mantenha fotos oficiais em `public/images/products/` e use caminhos iniciados em `/images/products/`.

Campos opcionais são `dimensions`, `materials`, `applications`, `specifications` (objeto com rótulos e valores), `additional` e `featured` (booleano para a vitrine inicial). Use medidas e materiais fornecidos pelo cliente. Campos sem dados ficam ocultos. Aplique um novo build após a atualização para gerar URLs e metadados estáticos. Com três ou mais produtos marcados como destaque, a apresentação inicial mantém o texto fixo durante parte da rolagem em desktop.

## Substituir imagens e marca

Adicione o logotipo oficial a `public/` e configure `company.logo`. Atualize também o favicon. As imagens atuais são ilustrações conceituais geradas para a experiência e estão identificadas como tal. Para substituir uma foto, mantenha as dimensões coerentes com os atributos do componente e forneça texto alternativo. Otimize a versão do hero para telas pequenas e preserve o contraste da tipografia sobre a fotografia.

## Configurar domínio e publicar

1. Copie `.env.example` para `.env.local` e informe a origem HTTPS oficial em `VITE_SITE_URL`, sem caminho.
2. Publique `dist` em hospedagem estática após executar `npm run build`. Na Vercel, use um plano autorizado para uso comercial. O projeto inclui `vercel.json` e `public/_redirects` para plataformas compatíveis com cada formato. Em outro serviço, configure a resolução de páginas `index.html` por diretório e encaminhe as rotas desconhecidas para o documento `404.html` gerado, com status 404 quando suportado.
3. Mantenha `VITE_INDEXABLE=false` durante a revisão. Nos ambientes de acesso restrito, configure a proteção de acesso na hospedagem. Após a aprovação, use `VITE_INDEXABLE=true` com a URL oficial e gere novo build para emitir canonical, sitemap e indexação.
4. Ative `VITE_STUDIO_CREDIT=true` quando o crédito da Nyx Studio for aprovado. Confira WhatsApp, Instagram e Google Maps no domínio publicado.

## Materiais pendentes

Envie o arquivo oficial do logotipo, fotografias autorizadas e fichas dos produtos com nomes e especificações confirmadas. Confirme a origem HTTPS definitiva e a aprovação do crédito da Nyx Studio. Os dados comerciais disponíveis foram transcritos do briefing. A publicação e a ativação da indexação dependem da aprovação da empresa.

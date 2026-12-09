# PetShop Feliz Aula — Next.js 16

Site institucional de pet shop construído com Next.js 16 (App Router), TypeScript, Tailwind CSS 4 e Turbopack.

Apresenta navegação fixa, seções de hero, serviços (banho e tosa, consulta veterinária, pet shop, hotelzinho), produtos em destaque, depoimentos de clientes e rodapé com contato.

## Tipo de projeto

Aplicação frontend estática (SSR/SSG via App Router) sem banco de dados, sem API routes e sem autenticação configurados inicialmente. Ideal como ponto de partida para sites institucionais ou vitrines de serviços locais.

## Tecnologias

| Tecnologia | Versão | Função |
|------------|--------|--------|
| Next.js | 16.5.0 | Framework React (App Router, Turbopack) |
| React | 19.3.1 | Interface do usuário |
| TypeScript | 5 | Tipagem estática |
| Tailwind CSS | 4.3.3 | Estilização utilitária |
| Turbopack | via `@tailwindcss/turbopack` | Build e dev server rápidos |

## Estrutura

```
src/
  app/
    layout.tsx   # Layout raiz (metadados, fontes Geist)
    page.tsx     # Página inicial (/) — PetShop Feliz Aula
    globals.css  # Estilos globais (Tailwind CSS 4)
    favicon.ico
public/          # Arquivos estáticos (ícones, imagens)
next.config.ts   # Config Next.js (Turbopack + loader Tailwind)
tsconfig.json    # TypeScript strict + alias @/* → ./src/*
eslint.config.mjs # ESLint com config do Next.js
package.json
```

O código-fonte segue o padrão `src/` e as importações internas usam o alias `@/*` (ex: `@/app/components/x`).

## Começando

Pré-requisito: [Node.js](https://nodejs.org/) (LTS).

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento com Turbopack:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

A página inicial pode ser editada em `src/app/page.tsx`; as atualizações são aplicadas automaticamente conforme você edita.

## Scripts disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento com Turbopack |
| `npm run build` | Gera o build de produção |
| `npm start` | Executa o servidor de produção após o build |
| `npm run lint` | Executa o ESLint |

## Deploy

A maneira mais fácil de deployar é usando a [Vercel Platform](https://vercel.com/new) dos criadores do Next.js.

Veja a [documentação de deploy do Next.js](https://nextjs.org/docs/app/building-your-application/deploying) para mais detalhes.

## Aprenda mais

- [Documentação do Next.js](https://nextjs.org/docs)
- [Aprenda Next.js](https://nextjs.org/learn)
- [Documentação do Tailwind CSS](https://tailwindcss.com/docs)
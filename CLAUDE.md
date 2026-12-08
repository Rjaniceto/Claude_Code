# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Visão geral

Projeto Next.js 16 (App Router) com TypeScript, Tailwind CSS 4 e Turbopack, usando o padrão `src/`.

## Comandos

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento com Turbopack |
| `npm run build` | Gera build de produção |
| `npm start` | Executa o servidor de produção após o build |
| `npm run lint` | Executa o ESLint |

Para rodar uma única página ou componente durante o desenvolvimento, acesse `http://localhost:3000` após iniciar o `dev`.

## Estrutura e arquitetura

- `src/app/` — rotas do App Router. Cada pasta é um segmento de rota.
  - `layout.tsx` — layout raiz da aplicação.
  - `page.tsx` — página inicial (`/`).
  - `globals.css` — estilos globais com Tailwind CSS 4.
- `src/` — código-fonte da aplicação (padrão `src-dir`).
- `public/` — arquivos estáticos (ex: `favicon.ico`).
- `next.config.ts` — configuração do Next.js, incluindo Turbopack com loader do Tailwind CSS.
- `tsconfig.json` — TypeScript com `strict: true`, import alias `@/*` mapeado para `./src/*`, e `moduleResolution: bundler`.
- `eslint.config.mjs` — ESLint com configuração padrão do Next.js.

## Convenções

- Componentes e páginas usam `.tsx`.
- Importações internas usam o alias `@/*` (ex: `import { x } from "@/app/components/x"`).
- Estilização com Tailwind CSS 4 (via `@tailwindcss/turbopack` no Turbopack).
- Não há banco de dados, API routes ou autenticação configurados inicialmente.

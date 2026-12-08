# Projeto Next.js 16

Projeto Next.js 16 com TypeScript, Tailwind CSS 4 e Turbopack, usando o padrão App Router com código-fonte em `src/`.

## Tecnologias

| Tecnologia | Versão |
|------------|--------|
| Next.js | 16.5.0 |
| React | 19.3.1 |
| TypeScript | 5 |
| Tailwind CSS | 4.3.3 |
| Turbopack | via `@tailwindcss/turbopack` |

## Começando

Primeiro, instale as dependências:

```bash
npm install
```

Em seguida, inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador para ver o resultado.

A página inicial pode ser editada em `src/app/page.tsx`. As atualizações são aplicadas automaticamente conforme você edita o arquivo.

## Scripts disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento com Turbopack |
| `npm run build` | Gera o build de produção |
| `npm start` | Executa o servidor de produção após o build |
| `npm run lint` | Executa o ESLint |

## Estrutura

```
src/
  app/
    layout.tsx   # Layout raiz com fontes Geist e metadados
    page.tsx     # Página inicial (/)
    globals.css  # Estilos globais com Tailwind CSS 4
public/          # Arquivos estáticos
next.config.ts   # Configuração do Next.js (Turbopack + Tailwind loader)
tsconfig.json    # TypeScript strict + alias @/* → ./src/*
eslint.config.mjs # ESLint com configuração do Next.js
```

## Aprenda mais

- [Documentação do Next.js](https://nextjs.org/docs)
- [Aprenda Next.js](https://nextjs.org/learn)
- [Documentação do Tailwind CSS](https://tailwindcss.com/docs)

## Deploy

A maneira mais fácil de deployar é usando a [Vercel Platform](https://vercel.com/new) dos criadores do Next.js.

Veja a [documentação de deploy do Next.js](https://nextjs.org/docs/app/building-your-application/deploying) para mais detalhes.

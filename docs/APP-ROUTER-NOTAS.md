# Notas: do Pages Router para o App Router

Este projeto usa o **App Router** (pasta `app/`), no Next.js 16 com **Cache Components** ligado.

## Mapa Pages Router → App Router

| Pages Router | App Router (este projeto) |
| --- | --- |
| `pages/index.tsx` | `app/page.tsx` |
| `pages/blog/[slug].tsx` | `app/blog/[slug]/page.tsx` |
| `_app.tsx` / `_document.tsx` | `app/layout.tsx` (Header, Footer e fontes ficam aqui) |
| `pages/404.tsx` | `app/not-found.tsx` |
| `_error.tsx` | `app/error.tsx` |
| `getStaticProps` | componente `async` que busca o dado direto (+ `"use cache"` se vier de API/CMS) |
| `getStaticPaths` | `generateStaticParams()` |
| `fallback: true` / ISR | App Shell + `loading.tsx` / Suspense (+ `cacheLife` para o tempo de cache) |
| `next/head` | `export const metadata` ou `generateMetadata()` |
| `<Link><a>…</a></Link>` | `<Link>…</Link>` (já renderiza o `<a>`) |

Rotas = pastas. O arquivo `page.tsx` torna a pasta acessível; os demais são **arquivos especiais**:

- `layout.tsx` envolve as páginas filhas e não remonta ao navegar.
- `loading.tsx` vira o fallback de um `<Suspense>` em volta da página.
- `error.tsx` vira um Error Boundary (precisa ser Client Component).
- `not-found.tsx` aparece quando `notFound()` é chamado, ou em URL sem rota.

## Server Components x Client Components

Todo componente em `app/` é **Server Component** por padrão: roda só no servidor, não envia o JS dele ao navegador, pode ser `async` e acessar dados direto. Ele **não** pode usar estado, efeitos, eventos nem APIs do navegador.

Para isso existe `"use client"` no topo do arquivo. Aqui só usam:

| Arquivo | Por que precisa ser Client |
| --- | --- |
| `components/nav-link.tsx` | `usePathname()` para marcar o link ativo |
| `components/mobile-menu.tsx` | `useState` para abrir/fechar |
| `components/ui/search-input.tsx` | `useState` + `useRef` (valor e botão de limpar) |
| `components/blog/blog-list.tsx` | `useState` para filtrar os posts |
| `components/blog/share-actions.tsx` | `window`, clipboard e `onClick` |
| `app/error.tsx` | Error Boundary exige Client Component |

Regra prática: comece no servidor e use `"use client"` só no menor componente que precisa de interatividade.

## Particularidades desta versão do Next

- `error.tsx` recebe `{ error, retry }`. `retry()` refaz a busca e a renderização; `reset()` só limpa o erro.
- Com Cache Components, não se usa `export const revalidate`. O cache vem de `"use cache"` + `cacheLife(...)`.
- `params` é uma Promise: `const { slug } = await params`.
- Com `loading.tsx`, o status HTTP já foi enviado como 200 quando o `notFound()` roda. O Next injeta `<meta name="robots" content="noindex">` para a página não ser indexada.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# StudioSpace client

Next.js 16 App Router client (React 19, TypeScript, Tailwind v4). This is still a `create-next-app` scaffold: app code is under `src/app`, generated shadcn UI under `src/components/ui`.

## Commands

- `npm run dev` — Turbopack dev server on `http://localhost:3000`.
- `npm run build` / `npm start` — production build and server.
- `npm run lint` — ESLint. There is no test runner; do not invent one.
- `npx next typegen && npx tsc --noEmit` — regenerate route types, then typecheck (no `typecheck` script exists).
- Node.js 20.9+ is required by Next 16.

Lint baseline: repo-wide `npm run lint` currently fails on `react-hooks/set-state-in-effect` in `src/components/ui/carousel.tsx` and `src/hooks/use-mobile.ts`. These are pre-existing generated files; check whether a failure predates your change before fixing it.

## Stack quirks

- Tailwind v4 is wired through the Turbopack loader in `next.config.ts` (`@tailwindcss/turbopack`), not PostCSS. There is no `tailwind.config.*`; theme tokens live in `src/app/globals.css`.
- shadcn is configured as `base-nova` style using `@base-ui/react` primitives, not Radix. Add components with `npx shadcn add <name>`; aliases are in `components.json`. A few newer components (`message-scroller`, `questionnaire`) come from `@shadcn/react`.
- Use `cn` from the `cn` package (`import { cn } from "cn"`, also re-exported by `@/lib/utils`), not `clsx`/`tailwind-merge`.
- React Compiler is enabled; do not add manual `useMemo`/`useCallback` by default.
- No formatter is configured; match the file you are editing (shadcn components omit semicolons, app shell files use them).
- `@/*` maps to `src/*`.

## Next.js 16 specifics

- `cacheComponents: true` and `partialPrefetching: true` are enabled. `fetch` is uncached by default; opt in with `"use cache"` plus `cacheLife`/`cacheTag`. Runtime APIs (`cookies()`, `headers()`, `searchParams`) must sit behind `<Suspense>` or the build errors.
- Cache Components requires the Node runtime; do not add `export const runtime = ...`.
- `PageProps<'/route'>` and `LayoutProps<'/route'>` are global generated types — no import needed.
- Prefer the version-matched docs in `node_modules/next/dist/docs/` (see managed block above) over older Next.js knowledge.

## Where things live

- `src/app` — routes and layouts only.
- `src/components/ui` — generated shadcn components.
- `src/hooks` — shared hooks (`use-mobile`, `use-highlighted-code`).
- `src/lib` — helpers: `utils.ts` (`cn` re-export) and `highlighter.tsx` (Shiki wrapper with lazy language loading).

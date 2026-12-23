# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — dev server at http://localhost:3000 (Turbopack)
- `npm run dev:https` — same server at https://localhost:3000, using a local `mkcert` certificate in `certificates/` (gitignored)
- `npm run build` — production build, exported as static files to `out/` (also the main type-check, since `tsc` is `noEmit`)
- `npm run lint` — ESLint (flat config, `eslint-config-next` core-web-vitals + typescript)

There is no test runner configured yet.

## Deployment

The site is hosted as static files on Plesk/IIS at `hookhub.kpa.ro`. Run `npm run build`, then upload the contents of `out/` to the subdomain's folder. `kpa.ro` itself hosts a different app; do not upload there.

## Stack and architecture

HookHub — early-stage Next.js 16.5 App Router project (fresh from `create-next-app`), React 19.3, TypeScript strict, Tailwind CSS v4.

- **Next.js version is newer than your training data.** Per `AGENTS.md`, read the relevant guide in `node_modules/next/dist/docs/` (`app/`, `architecture/`, `messages/` for error explanations) before writing Next.js code.
- **`next.config.ts` enables non-default behavior** that affects how pages must be written:
  - `output: "export"` — static export with no server at request time, so no cookies, headers, redirects, Server Actions or default image optimization (see `node_modules/next/dist/docs/app/guides/static-exports.md`). `cacheComponents` and `partialPrefetching` do not support it and must stay off.
  - `experimental.agentFeedback: true` — drives the feedback-reporting block in `AGENTS.md`.
- **Tailwind is wired through Turbopack, not PostCSS**: `*.css` files are run through the `@tailwindcss/turbopack` loader configured in `next.config.ts`; there is no `postcss.config`. Theme tokens (colors, Geist font variables) are defined with `@theme inline` in `src/app/globals.css`.
- Route component props use Next's generated global helper types (e.g. `LayoutProps<"/">` in `src/app/layout.tsx`, likewise `PageProps<...>`), generated into `.next/types` — run `dev` or `build` if they appear missing.
- Import alias: `@/*` maps to `./src/*`.
- **UI is Shadcn UI** (`components.json`; components in `src/components/ui`). Dark mode follows `prefers-color-scheme`, not a `.dark` class; restore that if the Shadcn CLI rewrites `src/app/globals.css`.
- Hooks shown on the main page live in `src/data/hooks.ts`; adding one only requires a new entry there.
- Keep `AGENTS.md` committed: `next dev` regenerates its blocks and will re-create the diff if removed.

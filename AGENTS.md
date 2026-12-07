# tredyffrin-aerial-photos

Bun + Turborepo monorepo for the Tredyffrin aerial photos site (Astro on Cloudflare via Alchemy).

## Package manager

- Use **Bun only** (`packageManager` in root `package.json`). Prefer `~/.bun/bin/bun` / `PATH="$HOME/.bun/bin:$PATH"` (see `.bun-version`).
- Install with `bun install`; after any `package.json` change, run `bun install` and commit `bun.lock` together. CI uses `--frozen-lockfile`.
- Shared deps live in root `workspaces.catalog`; consumers use `"catalog:"`. App-only deps stay local. Do not use `npx` / `npm` / `pnpm` / `yarn` unless debugging something that requires them.
- Lint/format tooling is at the **repo root**: `bunx ultracite check`, `bunx ultracite fix`, `bunx ultracite doctor` (also `bun run lint` / `bun run check` / `bun run fix`). An `afterFileEdit` hook runs `bunx ultracite fix --hook`. For Ultracite coding standards, use the project Ultracite skill — do not paste the full standards essay into always-on context.

## Layout

- `apps/web` — Astro 7 frontend (React islands, Tailwind, Sanity client)
- `packages/config` — shared TS config
- `packages/env` — shared env schema
- `packages/infra` — Alchemy / Cloudflare deploy

## Common scripts (from repo root)

- `bun run dev` / `bun run dev:web` — Astro dev server
- `bun run build` — Turbo build
- `bun run check-types` — Turbo typecheck
- `bun run test` / `bun run test:unit` / `bun run test:web` — Vitest
- `bun run test:e2e` — Playwright (`bun run test:e2e:install` first if needed)
- `bun run deploy:preflight` / `bun run deploy:safe` / `bun run deploy` — Cloudflare via Alchemy
- `bun run destroy` — tear down infra

## Deploy notes

Copy `packages/infra/.env.example` to `packages/infra/.env` and set `PUBLIC_SERVER_URL`, `ALCHEMY_STAGE`, and Cloudflare credentials before deploy. Prefer `deploy:safe` (runs prerender checks).

## Design & content

- Visual system: [`docs/DESIGN.md`](docs/DESIGN.md) (Curated Manuscript — parchment/ink, Newsreader + Public Sans). Scoped rule applies on UI work.
- Sanity data flow: [`docs/sanity-integration.md`](docs/sanity-integration.md). Client/queries under `apps/web/src/lib/sanity/`.

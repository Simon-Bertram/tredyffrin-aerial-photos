# Updating dependencies

How to bump packages in this Bun + Turborepo monorepo without drifting versions across workspaces.

Use the pinned Bun binary (`~/.bun/bin/bun` or `PATH="$HOME/.bun/bin:$PATH"`). See [`.bun-version`](../.bun-version) and root [`package.json`](../package.json) `packageManager`.

## Why the catalog exists

Root `package.json` → `workspaces.catalog` pins **one** version range for each shared package. Workspace packages declare `"pkg": "catalog:"` instead of their own ranges.

That keeps root, `web`, `@tredyffrin-aerial-photos/env`, and `@tredyffrin-aerial-photos/infra` on the same `dotenv`, `zod`, `typescript`, and similar packages. Without the catalog, each `package.json` can creep to a different major or minor and break installs, types, or runtime in subtle ways.

## Catalog vs local

| Rule | Action |
| --- | --- |
| Used in **2+** workspaces (root counts) | Put the version in `workspaces.catalog`. Consumers use `"catalog:"`. |
| Used in **one** app or package | Keep a caret range in that package’s `package.json`. |
| Changing a shared version | Edit **only** the catalog entry, then `bun install`. |

Never use `"latest"`. Never give the same package name different majors across workspaces.

### Current catalog membership

| Package | Typical consumers |
| --- | --- |
| `dotenv` | root, web, env, infra |
| `zod` | root, web, env, infra |
| `typescript` | root, web, env, infra |
| `@cloudflare/workers-types` | root, web |
| `alchemy` | web, infra |

Single-consumer packages stay local. Examples: `maplibre-gl` and fonts on `web`; Biome, Playwright, Vitest, Turbo on the root.

## Check drift

```bash
PATH="$HOME/.bun/bin:$PATH" bun outdated -r
```

Columns:

- **Current** — what the lockfile / range resolved to now
- **Update** — newest version that still satisfies the current range (or same-line bump Bun suggests)
- **Latest** — newest published version (may be a **major**)

Same major as Current → usually safe to batch with other patches/minors. Latest is a new major → separate PR and changelog review.

## How to update

1. **Classify** — catalog (2+ workspaces) or local (one consumer)?
2. **Edit** — catalog version in root `workspaces.catalog`, or the single package’s range.
3. **Install** — `PATH="$HOME/.bun/bin:$PATH" bun install` and commit `bun.lock` with the `package.json` change. CI uses `bun install --frozen-lockfile`.
4. **Verify**:
   - `bun outdated -r`
   - `bun run check-types`
   - `bun run lint`
   - `bun run test` (and `bun run test:e2e:install` after Playwright bumps)
5. Smoke anything risky (maps, deploy tooling) before merging.

```text
bun outdated -r
        │
        ▼
  Used in 2+ workspaces?
     │            │
    yes           no
     │            │
     ▼            ▼
  Edit catalog   Edit that package.json
     │            │
     └─────┬──────┘
           ▼
    bun install + bun.lock
           ▼
  check-types / lint / test / outdated -r
```

## PR sequencing

Prefer one concern per PR:

1. **Hygiene / anti-skew** — pin `"latest"`, move misplaced deps, fix catalog membership.
2. **Safe patches and minors** — same major as Current.
3. **One major per PR** — e.g. `dotenv` 17→18, TypeScript 6→7, Vitest 4→5. Do not batch majors with routine bumps.
4. **Alchemy** — stay on the catalog `0.93.x` pin until you intentionally adopt a stable 2.x; do not mix `2.0.0-beta.*` into routine updates.

## Hard rules

- Bun only for installs and scripts in this repo (not npm/pnpm/yarn/`npx` unless debugging that tool).
- Commit `bun.lock` whenever any `package.json` changes.
- Shared versions change only in `workspaces.catalog`.
- After install, catalog packages should appear as one aligned row in `bun outdated -r`, not divergent workspace versions.

## Worked examples

### Catalog package (`@cloudflare/workers-types`)

1. In root `package.json` `workspaces.catalog`, bump e.g. `"@cloudflare/workers-types": "^5.20261203.1"`.
2. Leave consumers as `"@cloudflare/workers-types": "catalog:"`.
3. `bun install`, commit lockfile, run `check-types` / `lint` / `test`.

### Web-local package (`maplibre-gl`)

1. In [`apps/web/package.json`](../apps/web/package.json), bump e.g. `"maplibre-gl": "^6.21.0"` (not in the catalog).
2. `bun install`, commit lockfile, run checks and smoke the map UI.

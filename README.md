# neoOMSI Website

Source for [neoomsi.com](https://neoomsi.com/), [docs.neoomsi.com](https://docs.neoomsi.com/), and the telemetry ingestion Worker at `telemetry.neoomsi.com`.

## Workspace structure

This repository is a `pnpm` monorepo:

- `packages/brand` (`@neoomsi/brand`): shared design tokens, brand assets, icons, platform metadata, and FAQ content.
- `packages/telemetry-schema` (`@neoomsi/telemetry-schema`): shared performance report types, validator, and schema example.
- `apps/web` (`@neoomsi/web`): main site built with Astro, Preact, Tailwind CSS v4, and Cloudflare Workers.
- `apps/docs` (`@neoomsi/docs`): versioned documentation site built with Astro Starlight and deployed to Cloudflare Workers.
- `apps/telemetry` (`@neoomsi/telemetry`): anonymous telemetry ingestion Worker backed by Cloudflare D1 and rate limiting (see [apps/telemetry/README.md](apps/telemetry/README.md)).

## Local development

### Prerequisites

- Node.js 24 or newer
- pnpm 10 or newer

### Setup

Install dependencies:

```sh
pnpm install
```

Start local dev servers:

```sh
pnpm run dev:web
pnpm run dev:docs
```

Type-check, test, build, and dry-run deployments:

```sh
pnpm run check
pnpm run test
pnpm run build
pnpm run dry-run:all
```

## Deployment

`apps/web` serves Atlas release notes and resolves installer and dedicated server downloads via Astro server endpoints on Cloudflare Workers. Run `pnpm --filter @neoomsi/web dry-run` to build and preview the Worker deployment locally.

Pushes to `main` deploy documentation, the main website, and the telemetry Worker to Cloudflare via GitHub Actions.

Manual deployment:

```sh
pnpm exec wrangler login
pnpm run deploy:docs
pnpm run deploy:web
pnpm run deploy:telemetry
```

## Licensing

- All rights reserved ([LICENSE](LICENSE)) for neoOMSI website code and site copy, except where an applicable license or separate permission grants reuse rights.
- Documentation in [`apps/docs/src/content/docs`](apps/docs/src/content/docs) is available under [CC BY-SA 4.0](apps/docs/public/LICENSE.txt), subject to any notices in the individual files.
- The bundled Google Material Symbols in [`packages/brand/assets/icons/material`](packages/brand/assets/icons/material) are licensed under the [Apache License 2.0](packages/brand/assets/icons/material/LICENSE.txt). Third-party dependencies and their assets have their own licenses.
- The neoOMSI name and logos are covered by the project [trademark guidelines](https://github.com/neoOMSI/neoOMSI/blob/main/TRADEMARKS.md).

See [NOTICE](NOTICE) for attribution and the neoOMSI engine notice.

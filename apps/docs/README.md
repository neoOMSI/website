# neoOMSI Docs (`docs.neoomsi.com`)

Astro + Starlight documentation site for neoOMSI, with versioned guides for **0.3.0 Stable** (`/`) and **0.4.0 Nightly** (`/next/`).

## Commands

Run from the `website/` workspace root:

```sh
pnpm --filter @neoomsi/docs dev
pnpm --filter @neoomsi/docs check
pnpm --filter @neoomsi/docs build
pnpm --filter @neoomsi/docs preview
pnpm --filter @neoomsi/docs dry-run
```

## Content layout

- `src/content/docs/` — **0.3.0 Stable** documentation (default version at `/`)
- `src/content/docs/next/` — **0.4.0 Nightly** documentation (`/next/`)
- `src/content/versions/next.json` — sidebar configuration for `0.4.0 Nightly`
- `public/examples/html-texture.html` — runnable HTML texture dashboard example
- `public/LICENSE.txt` — Creative Commons Attribution-ShareAlike 4.0 license

# neoOMSI Docs (`docs.neoomsi.com`)

Astro + Starlight documentation site for neoOMSI, with versioned guides for **0.4.0 Stable** (`/`), **0.5.0 Nightly** (`/v0-5/`) and an archive of **0.3.0** (`/v0-3/`).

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

- `src/content/docs/` — **0.4.0 Stable** documentation (default version at `/`)
- `src/content/docs/v0-5/` contains **0.5.0 Nightly** guides. Its sidebar is in `src/content/versions/v0-5.json`.
- `src/content/docs/v0-3/` — archived **0.3.0** documentation (`/v0-3/`)
- `src/content/versions/v0-3.json` — sidebar configuration for the 0.3.0 archive
- `public/examples/html-texture.html` — runnable HTML texture dashboard example
- `public/LICENSE.txt` — Creative Commons Attribution-ShareAlike 4.0 license
- `public/_redirects` — sends old `/next/` links to the corresponding stable page

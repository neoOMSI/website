# neoOMSI Website

Source for [neoomsi.com](https://neoomsi.com/) and its public guides at
[docs.neoomsi.com](https://docs.neoomsi.com/).

## Overview

The main site is built with React 19, Vite, Tailwind CSS, and TypeScript. Its static
pages are prerendered and served through Cloudflare Workers. The versioned docs site
uses Docusaurus and is in [docs-site](docs-site/README.md).

## Local development

### Prerequisites

- Node.js 24 or newer
- npm 10 or newer

### Setup

Install dependencies:

```sh
npm install
```

Start the Vite development server:

```sh
npm run dev
```

Build and prerender static pages:

```sh
npm run build
```

Preview the production build locally:

```sh
npm run preview
```

## Deployment

The Releases page links to `/releases/versions.json` and
`/releases/changelog.json`. The first lists public game versions, channels and
publish dates. The second maps each version to its Markdown release notes.
Run `npm run export:releases` after publishing to GitHub, then commit both JSON
files together. The export keeps entries from previous runs when a release is
no longer listed on GitHub.

Deployments trigger automatically on pushes to the `main` branch via GitHub Actions, publishing to Cloudflare Workers.

Manual deployment:

```sh
npx wrangler login
npm run deploy
```

## Licensing

- All rights reserved for neoOMSI website code and site copy, except where an applicable license or separate permission grants reuse rights.
- Documentation in [`docs-site/docs`](docs-site/docs) and [`docs-site/versioned_docs`](docs-site/versioned_docs) is available under [CC BY-SA 4.0](docs-site/static/LICENSE.txt), subject to any notices in the individual files.
- The bundled Google Material Symbols in [`assets/icons/material`](assets/icons/material) are licensed under the [Apache License 2.0](assets/icons/material/LICENSE.txt). Third-party dependencies and their assets have their own licenses.
- The neoOMSI name and logos are covered by the project [trademark guidelines](https://github.com/neoOMSI/neoOMSI/blob/main/TRADEMARKS.md).

See [NOTICE](NOTICE) for attribution and the neoOMSI engine notice.

import type { APIRoute } from "astro";
import { DOCS, DOCS_SITE, REPO } from "@neoomsi/brand";
import { absolute } from "../lib/routes";
import { canonical, DESCRIPTION } from "../lib/seo";

export const prerender = true;

const summary = `# neoOMSI

> ${DESCRIPTION}

neoOMSI requires an installed copy of OMSI 2 and contains no game content of its own. It targets the observable behavior of OMSI 2.2.032 on a modern 64-bit engine. It developed independently from an earlier openOMSI codebase.
`;

export const GET: APIRoute = () => {
  const docs = DOCS.map((d) => `- [${d.title}](${DOCS_SITE}${d.path})`);

  const body = `${summary}
## Pages

- [Download](${canonical("/download")}): Development builds for Windows, macOS and Linux, plus dedicated server
- [FAQ](${canonical("/faq")}): Purpose, requirements, 64-bit architecture, and supported platforms
- [neoOMSI and openOMSI](${canonical("/openomsi")}): Relationship to openOMSI, shared origin, and side-by-side setup
- [Releases](${canonical("/releases")}): Published engine versions, nightly builds, and changelogs

## Docs

All player, server, creator, and compatibility guides, including versioned releases:

- [Documentation site](${DOCS_SITE}/)
- [neoSTUDIO map editor manual](${DOCS_SITE}/studio/)
${docs.join("\n")}

## Optional

- [Full text](${absolute("llms-full.txt")}): The FAQ and every document in one file
- [Releases repository](https://github.com/${REPO}): The neoOMSI repository on GitHub
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

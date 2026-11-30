import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import type { APIRoute } from "astro";
import { DOCS, DOCS_SITE, FAQ, OPENOMSI_FAQ, type Question } from "@neoomsi/brand";
import { DESCRIPTION } from "../lib/seo";

export const prerender = true;

const require = createRequire(import.meta.url);
const brandAsset = require.resolve(
  "@neoomsi/brand/assets/icons/app/neoomsi-512.png",
);
const docsRoot = resolve(dirname(brandAsset), "../../../../../apps/docs/src/content/docs");

function readDocSource(path: string, source: string): string {
  const nextPath = join(docsRoot, "next", source);
  const basePath = join(docsRoot, source);
  const primary = path.startsWith("/next/") ? nextPath : basePath;
  const fallback = path.startsWith("/next/") ? basePath : nextPath;
  const filePath = existsSync(primary) ? primary : fallback;
  const raw = readFileSync(filePath, "utf8");
  return raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, "").trim();
}

const answers = (list: Question[]) =>
  list.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n");

export const GET: APIRoute = () => {
  const summary = `# neoOMSI

> ${DESCRIPTION}

neoOMSI requires an installed copy of OMSI 2 and contains no game content of its own. It targets the observable behavior of OMSI 2.2.032 on a modern 64-bit engine. It developed independently from an earlier openOMSI codebase.
`;

  const docSections = DOCS.map(
    (d) =>
      `## ${d.title}\n\nSource: ${DOCS_SITE}${d.path}\n\n${readDocSource(d.path, d.source)}`,
  ).join("\n\n");

  const body = `${summary}
## Frequently asked questions

${answers(FAQ)}

## neoOMSI and openOMSI

${answers(OPENOMSI_FAQ)}

${docSections}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

import { getCollection, getEntry } from "astro:content";
import type { APIRoute } from "astro";
import { DOCS, DOCS_SITE, FAQ, OPENOMSI_FAQ, type Question } from "@neoomsi/brand";
import { DESCRIPTION } from "../lib/seo";

export const prerender = true;

async function readDocSource(source: string): Promise<string> {
  const entry = await getEntry("docs", source.replace(/\.md$/, ""));
  if (!entry?.body) throw new Error(`Missing documentation source: ${source}`);
  return entry.body.trim();
}

const answers = (list: Question[]) =>
  list.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n");

export const GET: APIRoute = async () => {
  const summary = `# neoOMSI

> ${DESCRIPTION}

neoOMSI requires an installed copy of OMSI 2 and contains no game content of its own. It targets the observable behavior of OMSI 2.2.032 on a modern 64-bit engine. It developed independently from an earlier openOMSI codebase.
`;

  const docSections = (
    await Promise.all(
      DOCS.map(
        async (d) =>
          `## ${d.title}\n\nSource: ${DOCS_SITE}${d.path}\n\n${await readDocSource(d.source)}`,
      ),
    )
  ).join("\n\n");

  const studio = await getCollection("docs", ({ id }) => id.startsWith("studio/"));
  const manual = studio
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((entry) =>
      `## neoSTUDIO · ${entry.data.title}\n\nSource: ${DOCS_SITE}/${entry.id}/\n\n${entry.body?.trim()}`,
    )
    .join("\n\n");

  const body = `${summary}
## Frequently asked questions

${answers(FAQ)}

## neoOMSI and openOMSI

${answers(OPENOMSI_FAQ)}

${docSections}

${manual}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

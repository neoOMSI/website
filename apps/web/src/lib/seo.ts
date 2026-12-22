import {
  DISCORD,
  FAQ,
  OPENOMSI,
  OPENOMSI_FAQ,
  REPO,
  SITE,
  type Question,
} from "@neoomsi/brand";
import { absolute, normalizePathname } from "./routes";

export interface Meta {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
  schema?: object[];
}

export const OG_IMAGE = { path: "og.png", width: 1200, height: 630 };

export const DESCRIPTION =
  "neoOMSI is a free 64-bit reimplementation of OMSI 2 in Rust. It uses maps, buses, and add-on files from your OMSI 2 installation.";

const ORG = {
  "@type": "Organization",
  "@id": `${SITE}#org`,
  name: "neoOMSI",
  url: SITE,
  logo: absolute("icon-512.png"),
  sameAs: [`https://github.com/${REPO}`, DISCORD],
};

const WEBSITE = {
  "@type": "WebSite",
  "@id": `${SITE}#website`,
  name: "neoOMSI",
  url: SITE,
  inLanguage: "en",
  publisher: { "@id": ORG["@id"] },
};

const APP = {
  "@type": "SoftwareApplication",
  "@id": `${SITE}#app`,
  name: "neoOMSI",
  description: DESCRIPTION,
  url: SITE,
  downloadUrl: absolute("/download/"),
  image: absolute(OG_IMAGE.path),
  applicationCategory: "GameApplication",
  applicationSubCategory: "Bus simulator",
  operatingSystem: "Windows 10, Windows 11, macOS 11, Linux",
  softwareRequirements: "An installed copy of OMSI 2",
  programmingLanguage: "Rust",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  publisher: { "@id": ORG["@id"] },
  isBasedOn: {
    "@type": "SoftwareApplication",
    name: "openOMSI",
    url: OPENOMSI.repo,
  },
};

const faqPage = (list: Question[]) => ({
  "@type": "FAQPage",
  mainEntity: list.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

const crumbs = (...items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["neoOMSI", "/"] as [string, string], ...items].map(
    ([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absolute(path),
    }),
  ),
});

const STATIC: Record<string, Omit<Meta, "path">> = {
  "/": {
    title: "neoOMSI: OMSI 2 rebuilt for modern systems",
    description: DESCRIPTION,
    schema: [APP],
  },
  "/download": {
    title: "Download neoOMSI for Windows, macOS, and Linux",
    description:
      "Download the neoOMSI installer for Windows, macOS, or Linux, or get a dedicated server build.",
    schema: [APP, crumbs(["Download", "/download/"])],
  },
  "/releases": {
    title: "neoOMSI releases and changelog",
    description:
      "Published neoOMSI releases, release candidates, and nightly changelogs.",
    schema: [crumbs(["Releases", "/releases/"])],
  },
  "/issues": {
    title: "neoOMSI issues: bugs and feature requests",
    description:
      "Open and closed neoOMSI bug reports and feature requests, tracked on GitHub. See current issues or report a problem with a map, bus, or mod.",
    schema: [crumbs(["Issues", "/issues/"])],
  },
  "/docs": {
    title: "neoOMSI documentation",
    description:
      "Guides for playing neoOMSI, hosting multiplayer sessions, and creating content.",
    schema: [crumbs(["Docs", "/docs/"])],
  },
  "/faq": {
    title: "neoOMSI FAQ: compatibility, installation, and supported systems",
    description:
      "Answers about neoOMSI: OMSI 2 requirements, map and bus compatibility, supported systems, mods, multiplayer, and project status.",
    schema: [faqPage(FAQ), crumbs(["FAQ", "/faq/"])],
  },
  "/openomsi": {
    title: "neoOMSI and openOMSI: comparison and differences",
    description:
      "A comparison of neoOMSI and openOMSI: design focus, supported platforms, graphics, audio, and multiplayer features.",
    type: "article",
    schema: [
      faqPage(OPENOMSI_FAQ),
      crumbs(["neoOMSI and openOMSI", "/openomsi/"]),
    ],
  },
  "/imprint": {
    title: "Imprint | neoOMSI",
    description:
      "Legal notice and contact details for the neoOMSI website, available in English and German.",
    schema: [crumbs(["Imprint", "/imprint/"])],
  },
  "/terms": {
    title: "Terms of service | neoOMSI",
    description:
      "Terms of service for the neoOMSI website, available in English and German.",
    type: "article",
    schema: [crumbs(["Terms of service", "/terms/"])],
  },
  "/privacy": {
    title: "Privacy policy | neoOMSI",
    description:
      "How neoOMSI processes personal data, which service providers are involved, and which rights you have.",
    type: "article",
    schema: [crumbs(["Privacy policy", "/privacy/"])],
  },
  "/privacy/telemetry": {
    title: "Performance report privacy",
    description:
      "What optional neoOMSI performance reports contain, how they help improve the game, and how long they are retained.",
    type: "article",
    schema: [crumbs(["Telemetry privacy", "/privacy/telemetry/"])],
  },
};

export function canonical(path: string): string {
  const norm = normalizePathname(path);
  return norm === "/" ? absolute("/") : absolute(`${norm.slice(1)}/`);
}

export function meta(
  path: string,
  override?: Partial<Omit<Meta, "path">>,
): Meta {
  const norm = normalizePathname(path);
  const page = STATIC[norm];
  if (page) return { ...page, ...override, path: norm };

  const issue = norm.match(/^\/issues\/(\d+)$/)?.[1];
  if (issue) {
    return {
      title: `Issue #${issue} | neoOMSI`,
      description: STATIC["/issues"].description,
      noindex: true,
      ...override,
      path: norm,
    };
  }

  return {
    title: "Page not found | neoOMSI",
    description: DESCRIPTION,
    noindex: true,
    ...override,
    path: norm,
  };
}

export function buildSchemaGraph(m: Meta) {
  return {
    "@context": "https://schema.org",
    "@graph": [ORG, WEBSITE, ...(m.schema ?? [])],
  };
}

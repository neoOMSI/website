import { marked } from "marked";

const ALLOWED_TAGS = new Set([
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "br",
  "hr",
  "blockquote",
  "pre",
  "code",
  "ul",
  "ol",
  "li",
  "dl",
  "dt",
  "dd",
  "strong",
  "b",
  "em",
  "i",
  "del",
  "s",
  "ins",
  "u",
  "sub",
  "sup",
  "mark",
  "kbd",
  "samp",
  "var",
  "small",
  "span",
  "div",
  "a",
  "img",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
  "details",
  "summary",
  "input",
]);

const VOID_TAGS = new Set(["br", "hr", "img", "input"]);

const GLOBAL_ATTRS = new Set(["id", "class", "title", "dir", "lang", "aria-label"]);

const TAG_ATTRS: Record<string, Set<string>> = {
  a: new Set(["href", "target", "rel"]),
  img: new Set(["src", "alt", "width", "height", "loading"]),
  th: new Set(["align", "colspan", "rowspan"]),
  td: new Set(["align", "colspan", "rowspan"]),
  ol: new Set(["start", "type"]),
  details: new Set(["open"]),
  input: new Set(["type", "checked", "disabled"]),
};

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  colon: ":",
  tab: "\t",
  newline: "\n",
};

function decodeEntities(value: string): string {
  return value.replace(
    /&(#x[0-9a-f]+|#\d+|[a-z]+);?/gi,
    (match, entity: string) => {
      const lower = entity.toLowerCase();
      if (lower.startsWith("#x")) {
        const code = Number.parseInt(lower.slice(2), 16);
        return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : "";
      }
      if (lower.startsWith("#")) {
        const code = Number.parseInt(lower.slice(1), 10);
        return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : "";
      }
      return NAMED_ENTITIES[lower] ?? match;
    },
  );
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function isSafeUrl(rawValue: string, attrName: string): boolean {
  const decoded = decodeEntities(rawValue)
    // Strip ASCII control chars and whitespace to prevent obfuscated schemes.
    .replace(/[\u0000-\u0020\u007f]+/g, "")
    .trim();

  if (!decoded) return false;

  if (/^(?:javascript|vbscript):/i.test(decoded)) return false;

  if (/^data:/i.test(decoded)) {
    return (
      attrName === "src" &&
      /^data:image\/(?:png|jpe?g|gif|webp|avif);base64,[a-z0-9+/=]+$/i.test(decoded)
    );
  }

  return (
    /^(?:https?:|mailto:)/i.test(decoded) ||
    decoded.startsWith("/") ||
    decoded.startsWith("#") ||
    decoded.startsWith("./") ||
    decoded.startsWith("../") ||
    !/^[a-z][a-z0-9+.-]*:/i.test(decoded)
  );
}

const ATTR_PATTERN =
  /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

function sanitizeAttributes(tag: string, rawAttrs: string): string {
  const allowedForTag = TAG_ATTRS[tag];
  const kept: string[] = [];
  let hasHref = false;
  let isCheckbox = false;

  for (const match of rawAttrs.matchAll(ATTR_PATTERN)) {
    const name = match[1].toLowerCase();
    if (name.startsWith("on")) continue;
    if (!GLOBAL_ATTRS.has(name) && !allowedForTag?.has(name)) continue;

    const rawVal = match[2] ?? match[3] ?? match[4] ?? "";
    if (name === "href" || name === "src") {
      if (!isSafeUrl(rawVal, name)) continue;
      if (name === "href") hasHref = true;
    }

    if (tag === "input") {
      if (name === "type") {
        if (rawVal.toLowerCase() !== "checkbox") continue;
        isCheckbox = true;
      }
      if (name === "checked" || name === "disabled") {
        kept.push(name);
        continue;
      }
    }

    if (tag === "details" && name === "open") {
      kept.push("open");
      continue;
    }

    kept.push(`${name}="${escapeAttr(decodeEntities(rawVal))}"`);
  }

  if (tag === "input" && !isCheckbox) return 'type="checkbox" disabled';
  if (tag === "a" && hasHref) {
    const hasRel = kept.some((a) => a.startsWith("rel="));
    if (!hasRel) kept.push('rel="noopener noreferrer nofollow"');
  }

  return kept.join(" ");
}

const STRIP_WITH_CONTENT =
  /<(script|style|iframe|object|embed|form|noscript|template|svg|math)\b[^>]*>[\s\S]*?<\/\1\s*>/gi;

const STRIP_UNCLOSED_DANGEROUS =
  /<\/?(?:script|style|iframe|object|embed|form|link|meta|base|noscript|template|svg|math|button|textarea|select|option)\b[^>]*>/gi;

export function sanitizeHtml(html: string): string {
  if (!html) return "";

  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(STRIP_WITH_CONTENT, "")
    .replace(STRIP_UNCLOSED_DANGEROUS, "");

  return cleaned.replace(
    /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*)>/g,
    (_full, slash: string, rawTag: string, rawAttrs: string) => {
      const tag = rawTag.toLowerCase();
      if (!ALLOWED_TAGS.has(tag)) return "";
      if (slash) return VOID_TAGS.has(tag) ? "" : `</${tag}>`;

      const attrs = sanitizeAttributes(tag, rawAttrs);
      return attrs ? `<${tag} ${attrs}>` : `<${tag}>`;
    },
  );
}

/** Parses untrusted GitHub/release Markdown into sanitized HTML without DOM dependencies. */
export function renderUntrustedMarkdown(markdown: string): string {
  if (!markdown) return "";
  const html = marked.parse(markdown, { async: false });
  return sanitizeHtml(html);
}

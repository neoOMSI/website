import { describe, expect, it } from "vitest";
import { renderUntrustedMarkdown, sanitizeHtml } from "../src/lib/sanitize";

describe("sanitizeHtml and renderUntrustedMarkdown", () => {
  it("returns empty string for empty input", () => {
    expect(renderUntrustedMarkdown("")).toBe("");
    expect(sanitizeHtml("")).toBe("");
  });

  it("strips dangerous elements along with their contents", () => {
    const dirty = [
      "<p>Safe intro</p>",
      "<script>alert('xss')</script>",
      "<style>body { display: none; }</style>",
      '<iframe src="https://evil.example/embed">fallback</iframe>',
      '<object data="https://evil.example/flash.swf">obj</object>',
      '<embed src="https://evil.example/plugin">',
      '<form action="https://evil.example/steal"><input type="text"></form>',
      "<svg><script>alert(1)</script></svg>",
      "<math><mtext>x</mtext></math>",
      '<link rel="stylesheet" href="https://evil.example/x.css">',
      '<meta http-equiv="refresh" content="0;url=https://evil.example">',
      "<!-- hidden comment -->",
      "<p>Safe outro</p>",
    ].join("\n");

    const clean = sanitizeHtml(dirty);
    expect(clean).toContain("<p>Safe intro</p>");
    expect(clean).toContain("<p>Safe outro</p>");
    expect(clean).not.toMatch(/<(?:script|style|iframe|object|embed|form|svg|math|link|meta)\b/i);
    expect(clean).not.toContain("alert(");
    expect(clean).not.toContain("display: none");
    expect(clean).not.toContain("hidden comment");
  });

  it("strips inline event handlers regardless of quoting or casing", () => {
    const dirty =
      '<p onclick="alert(1)" OnMouseOver=alert(2) title=\'ok\'><a href="https://neoomsi.com" onerror="evil()">Link</a><img src="https://neoomsi.com/a.png" onLoad=evil() alt="Pic"></p>';
    const clean = sanitizeHtml(dirty);

    expect(clean).not.toMatch(/\son[a-z]+\s*=/i);
    expect(clean).toContain('title="ok"');
    expect(clean).toContain('href="https://neoomsi.com"');
    expect(clean).toContain('src="https://neoomsi.com/a.png"');
    expect(clean).toContain('alt="Pic"');
  });

  it("blocks javascript:, vbscript:, and non-image data: URLs including obfuscated variants", () => {
    const dirty = [
      '<a href="javascript:alert(1)">js</a>',
      '<a href="  JaVaScRiPt:alert(1)">js-case</a>',
      '<a href="java&#x09;script:alert(1)">js-tab</a>',
      '<a href="&#106;avascript:alert(1)">js-entity</a>',
      '<a href="javascript&colon;alert(1)">js-colon</a>',
      '<a href="vbscript:msgbox(1)">vbs</a>',
      '<a href="data:text/html,<script>alert(1)</script>">data-html</a>',
      '<a href="data:image/png;base64,AAAA">data-href-img</a>',
      '<img src="javascript:alert(1)" alt="bad-img">',
      '<img src="data:text/html;base64,PGh0bWw+" alt="bad-data">',
      '<img src="data:image/svg+xml;base64,PHN2Zz4=" alt="bad-svg">',
    ].join("");

    const clean = sanitizeHtml(dirty);
    expect(clean).not.toContain("javascript:");
    expect(clean).not.toContain("vbscript:");
    expect(clean).not.toContain("data:");
    expect(clean).not.toContain("href=");
    expect(clean).not.toContain("src=");
  });

  it("preserves safe markdown HTML structures and safe links/images", () => {
    const md = [
      "## Release Notes",
      "",
      "Visit [neoOMSI](https://neoomsi.com/download/) or [email](mailto:hi@neoomsi.com) or [local](/faq/).",
      "",
      "Inline `cargo test` and block:",
      "",
      "```rust",
      'fn main() { println!("ok"); }',
      "```",
      "",
      "- Item one",
      "- [x] Checked task",
      "",
      "| Col A | Col B |",
      "| :--- | ---: |",
      "| 1 | 2 |",
      "",
      "![Screenshot](https://neoomsi.com/shot.png)",
    ].join("\n");

    const clean = renderUntrustedMarkdown(md);
    expect(clean).toContain("<h2>Release Notes</h2>");
    expect(clean).toContain('<a href="https://neoomsi.com/download/" rel="noopener noreferrer nofollow">neoOMSI</a>');
    expect(clean).toContain('<a href="mailto:hi@neoomsi.com" rel="noopener noreferrer nofollow">email</a>');
    expect(clean).toContain('<a href="/faq/" rel="noopener noreferrer nofollow">local</a>');
    expect(clean).toContain("<code>cargo test</code>");
    expect(clean).toContain("<pre><code");
    expect(clean).toContain("<ul>");
    expect(clean).toContain("<li>Item one</li>");
    expect(clean).toContain('<input checked disabled type="checkbox">');
    expect(clean).toContain("<table>");
    expect(clean).toContain("<thead>");
    expect(clean).toContain("<tbody>");
    expect(clean).toContain('<img src="https://neoomsi.com/shot.png" alt="Screenshot">');
  });

  it("allows base64 raster data:image URLs on img src and normalizes non-checkbox inputs", () => {
    const clean = sanitizeHtml(
      '<img src="data:image/png;base64,iVBORw0KGgo=" alt="badge"><input type="password" value="secret">',
    );
    expect(clean).toContain('src="data:image/png;base64,iVBORw0KGgo="');
    expect(clean).toContain('<input type="checkbox" disabled>');
    expect(clean).not.toContain("password");
    expect(clean).not.toContain("secret");
  });
});

import { describe, expect, it } from "vitest";
import { DESCRIPTION, buildSchemaGraph, canonical, meta } from "../src/lib/seo";

describe("seo helpers", () => {
  it("builds canonical trailing-slash URLs", () => {
    expect(canonical("/")).toBe("https://neoomsi.com/");
    expect(canonical("/download")).toBe("https://neoomsi.com/download/");
    expect(canonical("/download/")).toBe("https://neoomsi.com/download/");
    expect(canonical("/issues/123")).toBe("https://neoomsi.com/issues/123/");
  });

  it("resolves metadata for static pages with overrides", () => {
    const home = meta("/");
    expect(home.path).toBe("/");
    expect(home.title).toContain("neoOMSI");
    expect(home.description).toBe(DESCRIPTION);
    expect(home.noindex).toBeUndefined();

    const download = meta("/download/");
    expect(download.path).toBe("/download");
    expect(download.description).toContain("installer");
    expect(download.noindex).toBeUndefined();
    expect(download.schema?.length).toBeGreaterThan(0);

    const releases = meta("/releases");
    expect(releases.description).toBe(
      "Published neoOMSI releases, release candidates, and nightly changelogs.",
    );

    const openomsi = meta("/openomsi", { title: "Custom title" });
    expect(openomsi.path).toBe("/openomsi");
    expect(openomsi.type).toBe("article");
    expect(openomsi.title).toBe("Custom title");
    expect(meta("/openomsi").title).toBe(
      "neoOMSI and openOMSI: comparison and differences",
    );
  });

  it("marks individual issue pages and unknown paths as noindex", () => {
    const issue = meta("/issues/123");
    expect(issue.path).toBe("/issues/123");
    expect(issue.title).toBe("Issue #123 | neoOMSI");
    expect(issue.noindex).toBe(true);

    const issueTrailing = meta("/issues/45/");
    expect(issueTrailing.path).toBe("/issues/45");
    expect(issueTrailing.noindex).toBe(true);

    const unknown = meta("/not-a-real-route");
    expect(unknown.title).toBe("Page not found | neoOMSI");
    expect(unknown.description).toBe(DESCRIPTION);
    expect(unknown.noindex).toBe(true);

    const nonNumericIssue = meta("/issues/abc");
    expect(nonNumericIssue.title).toBe("Page not found | neoOMSI");
    expect(nonNumericIssue.noindex).toBe(true);
  });

  it("builds JSON-LD schema graph with Organization, WebSite, and page nodes", () => {
    const homeGraph = buildSchemaGraph(meta("/"));
    expect(homeGraph["@context"]).toBe("https://schema.org");
    const homeTypes = homeGraph["@graph"].map((node) => (node as { "@type": string })["@type"]);
    expect(homeTypes).toEqual(["Organization", "WebSite", "SoftwareApplication"]);

    const faqGraph = buildSchemaGraph(meta("/faq"));
    const faqTypes = faqGraph["@graph"].map((node) => (node as { "@type": string })["@type"]);
    expect(faqTypes).toEqual(["Organization", "WebSite", "FAQPage", "BreadcrumbList"]);

    const faqNode = faqGraph["@graph"].find(
      (node) => (node as { "@type": string })["@type"] === "FAQPage",
    ) as { mainEntity: Array<{ "@type": string; name: string; acceptedAnswer: { "@type": string; text: string } }> };
    expect(faqNode.mainEntity.length).toBeGreaterThan(0);
    expect(faqNode.mainEntity[0]["@type"]).toBe("Question");
    expect(faqNode.mainEntity[0].acceptedAnswer["@type"]).toBe("Answer");

    const issueGraph = buildSchemaGraph(meta("/issues/123"));
    const issueTypes = issueGraph["@graph"].map((node) => (node as { "@type": string })["@type"]);
    expect(issueTypes).toEqual(["Organization", "WebSite"]);
  });
});

import { readdirSync } from "node:fs";
import { DOCS } from "@neoomsi/brand";
import { describe, expect, it } from "vitest";
import {
  DOC_VERSIONS,
  docGroups,
  docHref,
  formatDocTables,
  parseDocId,
  STABLE_VERSION,
  versionHref,
} from "../src/lib/docs";

const ids = readdirSync(new URL("../src/content/docs", import.meta.url), {
  recursive: true,
  encoding: "utf8",
})
  .filter((file) => file.endsWith(".md"))
  .map((file) => file.replace(/\\/g, "/").replace(/\.md$/, ""));

const [nightly, , archive] = DOC_VERSIONS;

describe("docs helpers", () => {
  it("lists every guide in its version", () => {
    const listed = DOC_VERSIONS.flatMap((version) =>
      docGroups(version, ids).flatMap((group) =>
        group.items.map((item) => [version.id, item.slug].filter(Boolean).join("/")),
      ),
    );
    expect(listed.sort()).toEqual([...ids].sort());
    for (const { path } of DOCS) {
      expect(ids).toContain(path.slice(1, -1));
    }
  });

  it("splits ids into version and guide", () => {
    expect(parseDocId("v0-5/player/controls")).toEqual({
      version: nightly,
      slug: "player/controls",
    });
    expect(parseDocId("server")).toEqual({
      version: STABLE_VERSION,
      slug: "server",
    });
  });

  it("switches to the same guide or the version overview", () => {
    expect(versionHref(nightly, "player/controls", ids)).toBe(
      "/docs/v0-5/player/controls/",
    );
    expect(versionHref(archive, "player/controls", ids)).toBe("/docs/v0-3/");
    expect(
      versionHref(STABLE_VERSION, "creators/wheelchairs-and-strollers", ids),
    ).toBe("/docs/");
    expect(docHref(STABLE_VERSION, "server")).toBe("/docs/server/");
  });

  it("keeps Studio guides separate from game versions", () => {
    const { version, slug } = parseDocId("studio/traffic-lights");
    expect(version.label).toBe("neoSTUDIO");
    expect(docHref(version, slug)).toBe("/docs/studio/traffic-lights/");
    expect(versionHref(version, "installer", ids)).toBe("/docs/studio/");
    expect(versionHref(STABLE_VERSION, slug, ids)).toBe("/docs/");
    const studio = docGroups(version, ids).flatMap((group) => group.items.map((item) => item.slug));
    expect(studio).toEqual(expect.arrayContaining(["first-map", "roads", "spline-creator", "map-bundler", "real-world", slug, "simulation", "chrono", "routes", "passengers", "timetable", "service-simulation", "hof", "displays"]));
    expect(studio).not.toContain("installer");
  });

  it("links to the public Studio overview from every game edition", () => {
    const studio = DOC_VERSIONS.find((entry) => entry.id === "studio")!;
    expect(docHref(studio)).toBe("/docs/studio/");
    for (const id of ids.filter((id) => !id.startsWith("studio/"))) {
      expect(versionHref(studio, parseDocId(id).slug, ids)).toBe("/docs/studio/");
    }
    const items = docGroups(studio, ids).flatMap((group) => group.items);
    expect(items.find((item) => item.slug === "timetable")?.label).toBe("Timetables and vehicle workings");
  });

  it("renders action and key tables as key rows", () => {
    const html = formatDocTables(
      "<table><thead><tr><th>Action</th><th>Key</th></tr></thead><tbody><tr><td><strong>Horn</strong></td><td><code>Shift + H</code> (hold)</td></tr></tbody></table>",
    );
    expect(html).toBe(
      '<ul class="keys"><li><span class="keys-action"><strong>Horn</strong></span><span class="keys-hold">Hold</span><span class="keys-combo"><kbd>Shift</kbd><span>+</span><kbd>H</kbd></span></li></ul>',
    );
  });

  it("wraps other tables for horizontal scrolling", () => {
    const table =
      "<table><thead><tr><th>Flag</th><th>Description</th></tr></thead><tbody></tbody></table>";
    expect(formatDocTables(table)).toBe(`<div class="table-scroll">${table}</div>`);
  });
});

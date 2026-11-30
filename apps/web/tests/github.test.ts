import { describe, expect, it, vi } from "vitest";
import { PLATFORMS, SERVERS } from "@neoomsi/brand";
import {
  ago,
  cachedGitHubProxy,
  fetchGitHubDirect,
  fetchIssues,
  fetchReleases,
  GitHubError,
  isEngineRelease,
  matchAsset,
  megabytes,
  newestRelease,
  releaseChannel,
  stripReleaseDownloadsSection,
  version,
  type Release,
} from "../src/lib/github";

function makeRelease(overrides: Partial<Release> = {}): Release {
  return {
    tag_name: "v0.3.0",
    name: "neoOMSI 0.3.0",
    body: "",
    published_at: "2026-10-01T12:00:00Z",
    prerelease: false,
    html_url: "https://github.com/neoOMSI/neoOMSI/releases/tag/v0.3.0",
    assets: [],
    ...overrides,
  };
}

describe("github helpers", () => {
  it("identifies engine releases vs non-engine content packs", () => {
    expect(isEngineRelease(makeRelease({ tag_name: "0.3.0" }))).toBe(true);
    expect(isEngineRelease(makeRelease({ tag_name: "v0.3.0" }))).toBe(true);
    expect(isEngineRelease(makeRelease({ tag_name: "0.4.0-nightly.g5005a6fc" }))).toBe(true);
    expect(isEngineRelease(makeRelease({ tag_name: "0.4.0-rc.1" }))).toBe(true);

    expect(isEngineRelease(makeRelease({ tag_name: "realistic-pax-1.0.0" }))).toBe(false);
    expect(isEngineRelease(makeRelease({ tag_name: "content-pack" }))).toBe(false);
    expect(isEngineRelease(makeRelease({ tag_name: "v1.2" }))).toBe(false);
  });

  it("classifies release channels", () => {
    expect(releaseChannel(makeRelease({ tag_name: "v0.3.0", prerelease: false }))).toBe("stable");
    expect(
      releaseChannel(makeRelease({ tag_name: "0.4.0-nightly.g5005a6fc", prerelease: true })),
    ).toBe("nightly");
    expect(releaseChannel(makeRelease({ tag_name: "0.4.0-rc.2", prerelease: true }))).toBe("rc");
    expect(releaseChannel(makeRelease({ tag_name: "0.4.0-alpha.1", prerelease: true }))).toBeUndefined();
  });

  it("picks newestRelease per channel and hides RC when older than or equal to Stable", () => {
    const oldStable = makeRelease({ tag_name: "0.2.0", published_at: "2026-08-01T00:00:00Z", prerelease: false });
    const newStable = makeRelease({ tag_name: "0.3.0", published_at: "2026-10-10T00:00:00Z", prerelease: false });
    const olderRc = makeRelease({ tag_name: "0.3.0-rc.1", published_at: "2026-10-05T00:00:00Z", prerelease: true });
    const equalRc = makeRelease({ tag_name: "0.3.0-rc.2", published_at: "2026-10-10T00:00:00Z", prerelease: true });
    const newerRc = makeRelease({ tag_name: "0.4.0-rc.1", published_at: "2026-10-15T00:00:00Z", prerelease: true });
    const nightlyOld = makeRelease({
      tag_name: "0.4.0-nightly.g11111111",
      published_at: "2026-10-12T00:00:00Z",
      prerelease: true,
    });
    const nightlyNew = makeRelease({
      tag_name: "0.4.0-nightly.g22222222",
      published_at: "2026-10-16T00:00:00Z",
      prerelease: true,
    });

    const listWithOldRc = [oldStable, newStable, olderRc, equalRc, nightlyOld, nightlyNew];
    expect(newestRelease(listWithOldRc, "stable")?.tag_name).toBe("0.3.0");
    expect(newestRelease(listWithOldRc, "rc")).toBeNull();
    expect(newestRelease(listWithOldRc, "nightly")?.tag_name).toBe("0.4.0-nightly.g22222222");

    const listWithNewRc = [...listWithOldRc, newerRc];
    expect(newestRelease(listWithNewRc, "rc")?.tag_name).toBe("0.4.0-rc.1");

    expect(newestRelease([olderRc], "rc")?.tag_name).toBe("0.3.0-rc.1");
    expect(newestRelease([], "stable")).toBeNull();
  });

  it("prioritizes exact suffix over loose substring matches in matchAsset", () => {
    const linuxDesktop = PLATFORMS.find((p) => p.key === "linux-x64")!;
    const linuxServer = SERVERS.find((s) => s.key === "server-linux-x64")!;

    const release = makeRelease({
      tag_name: "v0.3.0",
      assets: [
        {
          name: "custom-linux-x64-symbols.zip",
          size: 100,
          browser_download_url: "https://example.com/symbols",
        },
        {
          name: "custom-linux-x64.zip",
          size: 200,
          browser_download_url: "https://example.com/linux",
        },
        {
          name: "alt-server-linux-x64-debug.zip",
          size: 300,
          browser_download_url: "https://example.com/srv-debug",
        },
        {
          name: "alt-server-linux-x64.zip",
          size: 400,
          browser_download_url: "https://example.com/srv",
        },
      ],
    });

    expect(matchAsset(release, linuxDesktop)?.name).toBe("custom-linux-x64.zip");
    expect(matchAsset(release, linuxServer)?.name).toBe("alt-server-linux-x64.zip");
  });

  it("formats version, megabytes, and relative time", () => {
    expect(version(makeRelease({ tag_name: "v0.3.0" }))).toBe("0.3.0");
    expect(version(makeRelease({ tag_name: "0.4.0-nightly.g5005a6fc" }))).toBe("0.4.0-nightly.g5005a6fc");

    expect(megabytes(1048576)).toBe("1 MB");
    expect(megabytes(52_428_800)).toBe("50 MB");

    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-27T12:00:00Z"));
    try {
      expect(ago("2026-11-27T11:59:40Z")).toBe("just now");
      expect(ago("2026-11-27T11:00:00Z")).toBe("1 hour ago");
      expect(ago("2026-11-25T12:00:00Z")).toBe("2 days ago");
    } finally {
      vi.useRealTimers();
    }
  });

  it("uses trailing-slash URLs before query strings for fetchReleases and fetchIssues", async () => {
    const requestedUrls: string[] = [];
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      requestedUrls.push(String(input));
      return new Response(JSON.stringify([]), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    });

    vi.stubGlobal("fetch", fetchMock);
    try {
      await fetchReleases();
      await fetchReleases("https://neoomsi.com/");
      await fetchIssues();
      await fetchIssues("closed", "https://neoomsi.com");
    } finally {
      vi.unstubAllGlobals();
    }

    expect(requestedUrls).toEqual([
      "/api/github/releases/",
      "https://neoomsi.com/api/github/releases/",
      "/api/github/issues/?state=open",
      "https://neoomsi.com/api/github/issues/?state=closed",
    ]);

    for (const reqUrl of requestedUrls) {
      const pathOnly = reqUrl.split("?")[0];
      expect(pathOnly.endsWith("/")).toBe(true);
    }
  });

  it("handles fetchGitHubDirect rate-limit, 404, and server errors", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response("rate limited", { status: 403 }))
      .mockResolvedValueOnce(new Response("missing", { status: 404 }))
      .mockResolvedValueOnce(new Response("oops", { status: 500 }));

    vi.stubGlobal("fetch", fetchMock);
    try {
      await expect(fetchGitHubDirect("releases")).rejects.toMatchObject({
        status: 403,
      });
      await expect(fetchGitHubDirect("issues/999")).rejects.toMatchObject({
        status: 404,
      });
      await expect(fetchGitHubDirect("releases")).rejects.toMatchObject({
        status: 500,
      });
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("normalizes cache hits, supports HEAD, and hides internal 502 error messages in cachedGitHubProxy", async () => {
    const stored = new Map<string, { body: string; status: number; headers: HeadersInit }>();
    const fakeCache = {
      match: vi.fn(async (req: Request) => {
        const hit = stored.get(req.url);
        return hit
          ? new Response(hit.body, { status: hit.status, headers: hit.headers })
          : undefined;
      }),
      put: vi.fn(async (req: Request, res: Response) => {
        stored.set(req.url, {
          body: await res.text(),
          status: res.status,
          headers: Object.fromEntries(res.headers.entries()),
        });
      }),
    };

    vi.stubGlobal("caches", { default: fakeCache });
    try {
      const cacheKey = "https://neoomsi.com/api/github/releases/";
      const miss = await cachedGitHubProxy(
        cacheKey,
        async () => [{ ok: true }],
        new Request(`${cacheKey}?cb=1`, { method: "GET" }),
      );
      expect(miss.status).toBe(200);
      expect(await miss.json()).toEqual([{ ok: true }]);

      const headHit = await cachedGitHubProxy(
        cacheKey,
        async () => {
          throw new Error("should not run on cache hit");
        },
        new Request(cacheKey, { method: "HEAD" }),
      );
      expect(headHit.status).toBe(200);
      expect(headHit.body).toBeNull();
      // Returned response headers are mutable (not frozen Cloudflare immutable headers).
      expect(() => headHit.headers.set("X-Test", "1")).not.toThrow();

      const internalFailure = await cachedGitHubProxy(
        "https://neoomsi.com/api/github/issues/?state=open",
        async () => {
          throw new Error("secret upstream stack trace");
        },
      );
      expect(internalFailure.status).toBe(502);
      expect(await internalFailure.json()).toEqual({
        error: "Could not reach GitHub. Try again shortly.",
      });

      const ghFailure = await cachedGitHubProxy(
        "https://neoomsi.com/api/github/issues/999/",
        async () => {
          throw new GitHubError("Not found on GitHub.", 404);
        },
      );
      expect(ghFailure.status).toBe(404);
      expect(await ghFailure.json()).toEqual({ error: "Not found on GitHub." });
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("populates Content-Length in bytes and awaits cache.put before resolving cachedGitHubProxy", async () => {
    const payload = { note: "OMSI\u00a02 €10" };
    const expectedJson = JSON.stringify(payload);
    const expectedBytes = String(new TextEncoder().encode(expectedJson).byteLength);

    let putResolved = false;
    let storedHeaders: Record<string, string> | undefined;
    const fakeCache = {
      match: vi.fn(async () => undefined),
      put: vi.fn(async (_req: Request, res: Response) => {
        storedHeaders = Object.fromEntries(res.headers.entries());
        await res.text();
        await new Promise((resolve) => setTimeout(resolve, 10));
        putResolved = true;
      }),
    };

    vi.stubGlobal("caches", { default: fakeCache });
    try {
      const res = await cachedGitHubProxy(
        "https://neoomsi.com/api/github/issues/1/",
        async () => payload,
      );
      expect(putResolved).toBe(true);
      expect(storedHeaders?.["content-length"]).toBe(expectedBytes);
      expect(res.headers.get("Content-Length")).toBe(expectedBytes);
      expect(await res.json()).toEqual(payload);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("forwards AbortSignal in fetchReleases and fetchIssues", async () => {
    const signals: (AbortSignal | undefined)[] = [];
    const fetchMock = vi.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      signals.push(init?.signal ?? undefined);
      return new Response(JSON.stringify([]), { status: 200 });
    });

    const controller = new AbortController();
    vi.stubGlobal("fetch", fetchMock);
    try {
      await fetchReleases({ signal: controller.signal });
      await fetchReleases("https://neoomsi.com", controller.signal);
      await fetchIssues("open", { signal: controller.signal });
      await fetchIssues("closed", "https://neoomsi.com", controller.signal);
    } finally {
      vi.unstubAllGlobals();
    }

    expect(signals).toEqual([
      controller.signal,
      controller.signal,
      controller.signal,
      controller.signal,
    ]);
  });

  it("strips ## Downloads and # Downloads sections from release notes", () => {
    expect(
      stripReleaseDownloadsSection(
        "## Changes\n- Fixed bug\n\n## Downloads\n- windows.zip\n",
      ),
    ).toBe("## Changes\n- Fixed bug");

    expect(
      stripReleaseDownloadsSection(
        "Summary line\n\n# downloads\n- linux.zip",
      ),
    ).toBe("Summary line");

    expect(
      stripReleaseDownloadsSection("## Changes\n- Added feature\n"),
    ).toBe("## Changes\n- Added feature");

    expect(stripReleaseDownloadsSection(null)).toBe("");
    expect(stripReleaseDownloadsSection(undefined)).toBe("");
  });
});

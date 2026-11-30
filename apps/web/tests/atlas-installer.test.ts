import { describe, expect, it, vi } from "vitest";
import { PLATFORMS, SERVERS } from "@neoomsi/brand";
import {
  branchLabel,
  fetchAtlasReleases,
  latestAtlasRelease,
  latestAtlasReleaseFromList,
  sortAtlasReleases,
  type AtlasRelease,
} from "../src/lib/atlas";
import {
  detectInstaller,
  findServerBuild,
  INSTALLER_ORIGIN,
  INSTALLER_PLATFORMS,
  installerPath,
  isValidInstallerPlatform,
  resolveInstallerDownloadUrl,
  resolveServerDownloadUrl,
} from "../src/lib/installer";
import {
  detectDesktopFamilyBuild,
  detectDesktopOs,
  isUnsupportedDevice,
} from "../src/lib/platform";
import {
  docPath,
  GITHUB_RELEASES_URL,
  isActiveRoute,
  normalizePathname,
  url,
} from "../src/lib/routes";
import * as releaseNotesRoute from "../src/pages/api/release-notes";
import * as installerRoute from "../src/pages/download/installer/[platform]";
import * as serverRoute from "../src/pages/download/server/[key]";

function makeAtlasRelease(overrides: Partial<AtlasRelease> = {}): AtlasRelease {
  return {
    version: "0.3.0",
    branch: "release",
    timestamp: "2026-10-01T12:00:00Z",
    changelog: "## Changes\n- Fixed bug",
    ...overrides,
  };
}

function routeCtx(
  reqUrl: string,
  method = "GET",
  params: Record<string, string> = {},
) {
  return {
    request: new Request(reqUrl, { method }),
    params,
  } as never;
}

describe("routes helpers", () => {
  it("normalizes paths, strips repeated leading slashes in url(), and matches active routes", () => {
    expect(url("/download/")).toBe("/download/");
    expect(url("//evil.com")).toBe("/evil.com");
    expect(normalizePathname("/download/")).toBe("/download");
    expect(normalizePathname("///")).toBe("/");

    expect(isActiveRoute("/releases/", "/releases")).toBe(true);
    expect(isActiveRoute("/issues/42/", "/issues")).toBe(true);
    expect(isActiveRoute("/issues-other/", "/issues")).toBe(false);
    expect(isActiveRoute("/", "/")).toBe(true);
    expect(isActiveRoute("/download/", "/")).toBe(false);
    expect(isActiveRoute("/faq/", undefined)).toBe(false);

    expect(docPath("USER_GUIDE")).toBe("https://docs.neoomsi.com/player/user-guide/");
  });
});

describe("installer helpers", () => {
  it("maps every desktop platform in @neoomsi/brand to a valid Atlas installer platform", () => {
    expect(Object.keys(INSTALLER_PLATFORMS).sort()).toEqual(
      PLATFORMS.map((p) => p.key).sort(),
    );
    for (const [buildKey, platform] of Object.entries(INSTALLER_PLATFORMS)) {
      expect(platform).toMatch(/^(win|mac|linux)_(x64|arm64)$/);
      expect(isValidInstallerPlatform(platform)).toBe(true);
      expect(installerPath(buildKey)).toBe(`/download/installer/${platform}/`);
    }

    expect(installerPath("unknown")).toBeUndefined();
    expect(isValidInstallerPlatform("windows-x64")).toBe(false);
    expect(isValidInstallerPlatform("")).toBe(false);
  });

  it("rejects mobile, iPadOS desktop-mode, ChromeOS, and 32-bit browsers", async () => {
    await expect(
      detectInstaller({
        userAgent:
          "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Mobile Safari/537.36",
        maxTouchPoints: 5,
      }),
    ).resolves.toBeUndefined();

    await expect(
      detectInstaller({
        userAgent:
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15",
        maxTouchPoints: 5,
      }),
    ).resolves.toBeUndefined();

    await expect(
      detectInstaller({
        userAgent: "Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) Chrome/120.0",
        maxTouchPoints: 0,
      }),
    ).resolves.toBeUndefined();

    await expect(
      detectInstaller({
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        maxTouchPoints: 0,
        userAgentData: {
          mobile: true,
          platform: "Windows",
          getHighEntropyValues: async () => ({
            architecture: "x86",
            bitness: "64",
          }),
        },
      }),
    ).resolves.toBeUndefined();

    await expect(
      detectInstaller({
        userAgent: "Mozilla/5.0 (Windows NT 10.0)",
        maxTouchPoints: 0,
        userAgentData: {
          mobile: false,
          platform: "Windows",
          getHighEntropyValues: async () => ({
            architecture: "x86",
            bitness: "32",
          }),
        },
      }),
    ).resolves.toBeUndefined();
  });

  it("detects desktop OS and architecture via UA-CH and legacy user-agent strings", async () => {
    await expect(
      detectInstaller({
        userAgent:
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
        maxTouchPoints: 0,
        userAgentData: {
          mobile: false,
          platform: "macOS",
          getHighEntropyValues: async () => ({
            architecture: "arm",
            bitness: "64",
          }),
        },
      }),
    ).resolves.toBe("macos-arm64");

    await expect(
      detectInstaller({
        userAgent:
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15",
        maxTouchPoints: 0,
      }),
    ).resolves.toBeUndefined();

    await expect(
      detectInstaller({
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        maxTouchPoints: 0,
      }),
    ).resolves.toBe("windows-x64");

    await expect(
      detectInstaller({
        userAgent: "Mozilla/5.0 (Windows NT 10.0; ARM64)",
        maxTouchPoints: 0,
        userAgentData: {
          mobile: false,
          platform: "Windows",
          getHighEntropyValues: async () => {
            throw new Error("denied");
          },
        },
      }),
    ).resolves.toBe("windows-arm64");

    await expect(
      detectInstaller({
        userAgent: "Mozilla/5.0 (X11; Linux x86_64) Firefox/130.0",
        maxTouchPoints: 0,
      }),
    ).resolves.toBe("linux-x64");

    await expect(
      detectInstaller({
        userAgent: "Mozilla/5.0 (X11; Linux aarch64) Firefox/130.0",
        maxTouchPoints: 0,
      }),
    ).resolves.toBe("linux-arm64");
  });

  it("validates installer manifests and constructs safe download URLs", () => {
    expect(
      resolveInstallerDownloadUrl("win_x64", {
        version: "0.4.0+1",
        files: [{ name: "readme.txt" }, { name: "neoOMSI-Installer.exe" }],
      }),
    ).toBe(
      `${INSTALLER_ORIGIN}/0.4.0%2B1/win_x64/download/neoOMSI-Installer.exe`,
    );

    expect(
      resolveInstallerDownloadUrl("mac_arm64", {
        version: "1.2.0-rc.1",
        files: [{ name: "neoomsi-installer.zip" }],
      }),
    ).toBe(
      `${INSTALLER_ORIGIN}/1.2.0-rc.1/mac_arm64/download/neoomsi-installer.zip`,
    );

    expect(
      resolveInstallerDownloadUrl("linux_x64", {
        version: "1.0.0",
        files: [{ name: "neoomsi-installer" }],
      }),
    ).toBe(`${INSTALLER_ORIGIN}/1.0.0/linux_x64/download/neoomsi-installer`);

    expect(
      resolveInstallerDownloadUrl("win_x64", {
        version: "../escape",
        files: [{ name: "neoomsi-installer.exe" }],
      }),
    ).toBeNull();

    expect(
      resolveInstallerDownloadUrl("win_x64", {
        version: "1.0.0",
        files: [{ name: "evil.exe" }],
      }),
    ).toBeNull();

    expect(
      resolveInstallerDownloadUrl("unknown", {
        version: "1.0.0",
        files: [{ name: "neoomsi-installer.exe" }],
      }),
    ).toBeNull();
  });

  it("resolves server download redirects and falls back to GitHub releases", () => {
    const linux = findServerBuild("server-linux-x64");
    expect(linux).toBeDefined();
    expect(findServerBuild("missing")).toBeUndefined();

    expect(
      resolveServerDownloadUrl(
        linux!,
        "https://github.com/neoOMSI/neoOMSI/releases/tag/v0.3.0",
      ),
    ).toBe(
      `${GITHUB_RELEASES_URL}/download/v0.3.0/neoOMSI-0.3.0-server-linux-x64.zip`,
    );

    expect(
      resolveServerDownloadUrl(
        { ...SERVERS[0], ext: "tar.gz" },
        "/neoOMSI/neoOMSI/releases/tag/0.4.1",
      ),
    ).toBe(
      `${GITHUB_RELEASES_URL}/download/0.4.1/neoOMSI-0.4.1-server-windows-x64.tar.gz`,
    );

    expect(
      resolveServerDownloadUrl(
        linux!,
        "https://github.com/neoOMSI/neoOMSI/releases/tag/0.4.0-rc.1",
      ),
    ).toBe(GITHUB_RELEASES_URL);

    expect(resolveServerDownloadUrl(linux!, null)).toBe(GITHUB_RELEASES_URL);
  });
});

describe("platform shared guards", () => {
  it("shares mobile/iPad guards and desktop family lookup", () => {
    expect(isUnsupportedDevice("Macintosh", 5)).toBe(true);
    expect(isUnsupportedDevice("Macintosh", 0)).toBe(false);
    expect(detectDesktopOs("Windows NT 10.0")).toBe("windows");
    expect(detectDesktopOs("macOS")).toBe("macos");
    expect(detectDesktopOs("X11; Linux x86_64")).toBe("linux");
    expect(detectDesktopOs("FreeBSD")).toBeUndefined();

    expect(
      detectDesktopFamilyBuild({
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
        maxTouchPoints: 0,
      })?.family,
    ).toBe("macOS");

    expect(
      detectDesktopFamilyBuild({
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
        maxTouchPoints: 5,
      }),
    ).toBeUndefined();
  });
});

describe("atlas helpers", () => {
  it("sorts releases newest first, maps branch labels, and prefers release branch for latest", () => {
    const oldStable = makeAtlasRelease({
      version: "0.2.0",
      branch: "release",
      timestamp: "2026-09-01T00:00:00Z",
    });
    const newStable = makeAtlasRelease({
      version: "0.3.0",
      branch: "release",
      timestamp: "2026-10-10T00:00:00Z",
    });
    const newerNightly = makeAtlasRelease({
      version: "0.4.0-nightly.1",
      branch: "nightly",
      timestamp: "2026-11-01T00:00:00Z",
    });

    expect(branchLabel("release")).toBe("Stable");
    expect(branchLabel("rc")).toBe("Release candidate");
    expect(branchLabel("nightly")).toBe("Nightly");
    expect(branchLabel("other")).toBeNull();

    const sorted = sortAtlasReleases([oldStable, newerNightly, newStable]);
    expect(sorted.map((r) => r.version)).toEqual([
      "0.4.0-nightly.1",
      "0.3.0",
      "0.2.0",
    ]);
    expect(sortAtlasReleases(null as unknown as AtlasRelease[])).toEqual([]);

    expect(
      latestAtlasReleaseFromList([oldStable, newerNightly, newStable])?.version,
    ).toBe("0.3.0");
    expect(latestAtlasReleaseFromList([newerNightly])?.version).toBe(
      "0.4.0-nightly.1",
    );
    expect(latestAtlasReleaseFromList([])).toBeNull();
  });

  it("fetches /api/release-notes/ with trailing slash and throws on failure or malformed JSON", async () => {
    const requestedUrls: string[] = [];
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      requestedUrls.push(String(input));
      if (requestedUrls.length === 1) {
        return new Response(
          JSON.stringify({
            versions: [
              makeAtlasRelease({
                version: "0.4.0-nightly.1",
                branch: "nightly",
                timestamp: "2026-11-01T00:00:00Z",
              }),
              makeAtlasRelease({
                version: "0.3.0",
                branch: "release",
                timestamp: "2026-10-10T00:00:00Z",
              }),
            ],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (requestedUrls.length === 2) {
        return new Response(JSON.stringify({ bad: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response("Unavailable", { status: 503 });
    });

    vi.stubGlobal("fetch", fetchMock);
    try {
      const latest = await latestAtlasRelease("https://neoomsi.com");
      expect(latest?.version).toBe("0.3.0");
      await expect(fetchAtlasReleases()).rejects.toThrow(
        "Could not load releases from Atlas.",
      );
      await expect(fetchAtlasReleases()).rejects.toThrow(
        "Could not load releases from Atlas.",
      );
    } finally {
      vi.unstubAllGlobals();
    }

    expect(requestedUrls).toEqual([
      "https://neoomsi.com/api/release-notes/",
      "/api/release-notes/",
      "/api/release-notes/",
    ]);
  });

  it("forwards AbortSignal in fetchAtlasReleases and latestAtlasRelease", async () => {
    const signals: (AbortSignal | undefined)[] = [];
    const fetchMock = vi.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      signals.push(init?.signal ?? undefined);
      return new Response(JSON.stringify({ versions: [] }), { status: 200 });
    });

    const controller = new AbortController();
    vi.stubGlobal("fetch", fetchMock);
    try {
      await fetchAtlasReleases({ signal: controller.signal });
      await latestAtlasRelease("https://neoomsi.com", controller.signal);
      await latestAtlasRelease({ signal: controller.signal });
    } finally {
      vi.unstubAllGlobals();
    }

    expect(signals).toEqual([
      controller.signal,
      controller.signal,
      controller.signal,
    ]);
  });
});

describe("astro server endpoints", () => {
  it("handles GET, HEAD (null body), 405 Allow, and 503 fallback on /api/release-notes/", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ versions: [] }), { status: 200 }),
      )
      .mockResolvedValueOnce(new Response("upstream down", { status: 502 }));

    vi.stubGlobal("fetch", fetchMock);
    try {
      const headRes = await releaseNotesRoute.HEAD(
        routeCtx("https://neoomsi.com/api/release-notes/", "HEAD"),
      );
      expect(headRes.status).toBe(200);
      expect(headRes.body).toBeNull();
      expect(headRes.headers.get("Cache-Control")).toBe("public, max-age=60");

      const errRes = await releaseNotesRoute.GET(
        routeCtx("https://neoomsi.com/api/release-notes/", "GET"),
      );
      expect(errRes.status).toBe(503);
      expect(errRes.headers.get("Retry-After")).toBe("60");
      expect(await errRes.json()).toEqual({
        error: "Release notes are temporarily unavailable.",
      });
    } finally {
      vi.unstubAllGlobals();
    }

    const postRes = await releaseNotesRoute.ALL(
      routeCtx("https://neoomsi.com/api/release-notes/", "POST"),
    );
    expect(postRes.status).toBe(405);
    expect(postRes.headers.get("Allow")).toBe("GET, HEAD");
  });

  it("handles 404 catalog fallback, HEAD null body, and 405 Allow on installer endpoint", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const target = String(input);
      if (target === `${INSTALLER_ORIGIN}/latest/win_x64`) {
        return new Response("Not found", { status: 404 });
      }
      if (target === INSTALLER_ORIGIN) {
        return new Response(
          JSON.stringify({
            versions: [
              { version: "0.9.0", timestamp: "2026-09-01T00:00:00Z" },
              { version: "1.0.0", timestamp: "2026-10-01T00:00:00Z" },
            ],
          }),
          { status: 200 },
        );
      }
      if (target === `${INSTALLER_ORIGIN}/1.0.0/win_x64`) {
        return new Response(
          JSON.stringify({
            version: "1.0.0",
            files: [{ name: "neoOMSI-Installer.exe" }],
          }),
          { status: 200 },
        );
      }
      return new Response("Unexpected", { status: 500 });
    });

    vi.stubGlobal("fetch", fetchMock);
    try {
      const res = await installerRoute.GET(
        routeCtx("https://neoomsi.com/download/installer/win_x64/", "GET", {
          platform: "win_x64",
        }),
      );
      expect(res.status).toBe(302);
      expect(res.headers.get("Location")).toBe(
        `${INSTALLER_ORIGIN}/1.0.0/win_x64/download/neoOMSI-Installer.exe`,
      );
      expect(res.headers.get("Cache-Control")).toBe("public, max-age=60");
    } finally {
      vi.unstubAllGlobals();
    }

    const notFoundHead = await installerRoute.HEAD(
      routeCtx("https://neoomsi.com/download/installer/bad/", "HEAD", {
        platform: "bad",
      }),
    );
    expect(notFoundHead.status).toBe(404);
    expect(notFoundHead.body).toBeNull();

    const methodNotAllowed = await installerRoute.ALL(
      routeCtx("https://neoomsi.com/download/installer/win_x64/", "POST", {
        platform: "win_x64",
      }),
    );
    expect(methodNotAllowed.status).toBe(405);
    expect(methodNotAllowed.headers.get("Allow")).toBe("GET, HEAD");
  });

  it("handles GET/HEAD redirect, GitHub fallback, 404, and 405 on server endpoint", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(null, {
          status: 302,
          headers: {
            Location: "https://github.com/neoOMSI/neoOMSI/releases/tag/v0.3.2",
          },
        }),
      )
      .mockRejectedValueOnce(new Error("timeout"));

    vi.stubGlobal("fetch", fetchMock);
    try {
      const headRes = await serverRoute.HEAD(
        routeCtx(
          "https://neoomsi.com/download/server/server-linux-x64/",
          "HEAD",
          { key: "server-linux-x64" },
        ),
      );
      expect(headRes.status).toBe(302);
      expect(headRes.headers.get("Location")).toBe(
        `${GITHUB_RELEASES_URL}/download/v0.3.2/neoOMSI-0.3.2-server-linux-x64.zip`,
      );

      const fallbackRes = await serverRoute.GET(
        routeCtx(
          "https://neoomsi.com/download/server/server-linux-x64/",
          "GET",
          { key: "server-linux-x64" },
        ),
      );
      expect(fallbackRes.status).toBe(302);
      expect(fallbackRes.headers.get("Location")).toBe(GITHUB_RELEASES_URL);
      expect(fallbackRes.headers.get("Cache-Control")).toBeNull();
    } finally {
      vi.unstubAllGlobals();
    }

    const notFound = await serverRoute.HEAD(
      routeCtx("https://neoomsi.com/download/server/nope/", "HEAD", {
        key: "nope",
      }),
    );
    expect(notFound.status).toBe(404);
    expect(notFound.body).toBeNull();

    const methodNotAllowed = await serverRoute.ALL(
      routeCtx("https://neoomsi.com/download/server/server-linux-x64/", "POST", {
        key: "server-linux-x64",
      }),
    );
    expect(methodNotAllowed.status).toBe(405);
    expect(methodNotAllowed.headers.get("Allow")).toBe("GET, HEAD");
  });
});

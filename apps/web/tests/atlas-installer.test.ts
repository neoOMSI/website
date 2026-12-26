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
  INSTALLER_ORIGIN,
  INSTALLER_PLATFORMS,
  installerPath,
  isValidInstallerPlatform,
  resolveInstallerAsset,
} from "../src/lib/installer";
import {
  detectDesktopFamilyBuild,
  detectDesktopOs,
  isUnsupportedDevice,
} from "../src/lib/platform";
import {
  docPath,
  isActiveRoute,
  normalizePathname,
  url,
} from "../src/lib/routes";
import * as releaseNotesRoute from "../src/pages/api/release-notes";
import * as installerRoute from "../src/pages/download/installer/[platform]";
import * as serverRoute from "../src/pages/download/server/[key]";
import * as serverBuildsRoute from "../src/pages/api/server-builds";
import { SERVER_PLATFORMS, type ServerRelease } from "../src/lib/server-downloads";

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

    expect(docPath("USER_GUIDE")).toBe("/docs/player/user-guide/");
    expect(docPath("SYSTEM_REQUIREMENTS")).toBe(
      "/docs/player/system-requirements/",
    );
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
      resolveInstallerAsset("win_x64", {
        version: "0.4.0+1",
        files: [{ name: "readme.txt" }, { name: "neoOMSI-Installer.exe" }],
      })?.location,
    ).toBe(
      `${INSTALLER_ORIGIN}/0.4.0%2B1/win_x64/download/neoOMSI-Installer.exe`,
    );

    expect(
      resolveInstallerAsset("mac_arm64", {
        version: "1.2.0-rc.1",
        files: [{ name: "neoomsi-installer.zip" }],
      })?.location,
    ).toBe(
      `${INSTALLER_ORIGIN}/1.2.0-rc.1/mac_arm64/download/neoomsi-installer.zip`,
    );

    expect(
      resolveInstallerAsset("linux_x64", {
        version: "1.0.0",
        files: [{ name: "neoomsi-installer" }],
      })?.location,
    ).toBe(`${INSTALLER_ORIGIN}/1.0.0/linux_x64/download/neoomsi-installer`);

    expect(
      resolveInstallerAsset("win_x64", {
        version: "../escape",
        files: [{ name: "neoomsi-installer.exe" }],
      }),
    ).toBeNull();

    expect(
      resolveInstallerAsset("win_x64", {
        version: "1.0.0",
        files: [{ name: "evil.exe" }],
      }),
    ).toBeNull();

    expect(
      resolveInstallerAsset("unknown", {
        version: "1.0.0",
        files: [{ name: "neoomsi-installer.exe" }],
      }),
    ).toBeNull();
  });

  it("maps every server card to an Atlas server platform", () => {
    expect([...SERVER_PLATFORMS.keys()]).toEqual(SERVERS.map(({ key }) => key));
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
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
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
      if (target === `${INSTALLER_ORIGIN}/1.0.0/win_x64/download/neoOMSI-Installer.exe` && init?.method === "HEAD") {
        return new Response(null, { headers: { "Content-Disposition": "attachment" } });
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

  it.each([
    ["win_x64", ".exe", "application/x-msdownload"],
    ["win_arm64", ".exe", "application/octet-stream"],
    ["mac_x64", ".zip", "application/zip"],
    ["mac_arm64", ".zip", "application/zip"],
    ["linux_x64", "", "application/octet-stream"],
    ["linux_arm64", "", "application/octet-stream"],
  ])("redirects GET and HEAD for %s without an attachment header", async (platform, ext, type) => {
    const name = "neoOMSI-Installer" + ext;
    const location = `${INSTALLER_ORIGIN}/2.0.0/${platform}/download/${name}`;
    const requestUrl = `https://neoomsi.com/download/installer/${platform}/`;
    vi.stubGlobal("fetch", vi.fn(async (target: string, init?: RequestInit) => {
      if (target === location && init?.method === "HEAD") {
        return new Response(null, { headers: { "Content-Type": type, "Content-Length": "1024" } });
      }
      return Response.json({ version: "2.0.0", files: [{ name, size: 1024 }] });
    }));
    try {
      for (const method of ["GET", "HEAD"] as const) {
        const res = await installerRoute[method](routeCtx(requestUrl, method, { platform }));
        expect(res.status).toBe(302);
        expect(res.headers.get("Location")).toBe(location);
        expect(res.body).toBeNull();
      }
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it.each([
    ["text/html; charset=utf-8", "1024"],
    ["application/json", "1024"],
    ["application/zip", "1024"],
    ["application/x-msdownload", "0"],
    ["application/octet-stream", "512"],
  ])("rejects invalid installer responses (%s, %s bytes)", async (type, length) => {
    vi.stubGlobal("fetch", vi.fn()
      .mockResolvedValueOnce(Response.json({
        version: "2.0.0",
        files: [{ name: "neoOMSI-Installer.exe", size: 1024 }],
      }))
      .mockResolvedValueOnce(new Response(null, {
        headers: { "Content-Type": type, "Content-Length": length },
      })));
    try {
      const res = await installerRoute.HEAD(
        routeCtx("https://neoomsi.com/download/installer/win_x64/", "HEAD", { platform: "win_x64" }),
      );
      expect(res.status).toBe(503);
      expect(res.headers.get("Cache-Control")).toBe("no-store");
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it.each([404, 503, 200])("returns to the download page when Atlas serves no attachment (HTTP %s)", async (status) => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(Response.json({
        version: "1.1.0",
        files: [{ name: "neoOMSI-Installer.exe" }],
      }))
      .mockResolvedValueOnce(new Response(null, { status }));
    vi.stubGlobal("fetch", fetchMock);
    try {
      const res = await installerRoute.GET(
        routeCtx("https://neoomsi.com/download/installer/win_x64/", "GET", { platform: "win_x64" }),
      );
      expect(res.status).toBe(303);
      expect(res.headers.get("Location")).toBe(
        `/download/?installer_error=${status === 200 ? "invalid" : status}#installer-downloads`,
      );
      expect(res.headers.get("Cache-Control")).toBe("no-store");
      expect(res.body).toBeNull();
      expect(fetchMock).toHaveBeenLastCalledWith(
        `${INSTALLER_ORIGIN}/1.1.0/win_x64/download/neoOMSI-Installer.exe`,
        expect.objectContaining({ method: "HEAD" }),
      );
    } finally {
      vi.unstubAllGlobals();
    }
  });

  const serverKey = "server-linux-x64";
  const serverUrl = `https://neoomsi.com/download/server/${serverKey}/`;
  const serverFiles = [
    { name: "neoomsi", size: 3 },
    { name: "start.sh", size: 3 },
    { name: ".neocontent", size: 0 },
    { name: "LICENSES/third party.txt", size: 3 },
  ];
  const serverManifest = (version = "0.4.0+5", files = serverFiles) =>
    Response.json({ version, timestamp: "2026-12-05T00:00:00Z", files: files.map((file) => ({ ...file, sha256: "a".repeat(64) })) });

  it("serves a pinned Linux setup script without proxying file bodies", async () => {
    const fetchMock = vi.fn(async (input: string, init?: RequestInit) => {
      if (!input.includes("/download/")) return serverManifest();
      if (init?.method === "HEAD") return new Response(null);
      return new Response(input.endsWith(".neocontent") ? "" : "abc");
    });
    vi.stubGlobal("fetch", fetchMock);
    try {
      const query = "?channel=nightly&version=0.4.0%2B5";
      const head = await serverRoute.HEAD(routeCtx(serverUrl + query, "HEAD", { key: serverKey }));
      expect(head.status).toBe(200);
      expect(head.body).toBeNull();
      expect(head.headers.get("Content-Disposition")).toContain("neoOMSI-0.4.0+5-server-linux-x64.sh");
      expect(fetchMock).toHaveBeenCalledTimes(4);
      expect(fetchMock.mock.calls.slice(1).every(([, init]) => init?.method === "HEAD")).toBe(true);
      expect(fetchMock.mock.calls[0][0]).toContain("/nightly/0.4.0%2B5/server_linux_x64");

      const download = await serverRoute.GET(routeCtx(serverUrl + query, "GET", { key: serverKey }));
      const script = await download.text();
      expect(download.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
      expect(head.headers.get("Content-Length")).toBe(String(new TextEncoder().encode(script).length));
      expect(script).toContain("sha256sum");
      expect(script).toContain("download '.neocontent' ''");
      expect(script).toContain("download 'LICENSES/third party.txt' 'https://neo-atlas.tavaria.dev/nightly/0.4.0%2B5/server_linux_x64/download/LICENSES/third%20party.txt'");
      expect(fetchMock).toHaveBeenCalledTimes(8);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("lists published Atlas channels and omits RC if Atlas has no RC builds", async () => {
    vi.stubGlobal("fetch", vi.fn(async (input: string) => {
      if (input.includes("/rc/")) return new Response(null, { status: 404 });
      if (input.includes("/download/")) return new Response(null);
      const files = input.includes("server_win_")
        ? serverFiles.map((entry) => ({...entry, name: entry.name === "neoomsi" ? "neoomsi.exe" : entry.name === "start.sh" ? "start.cmd" : entry.name}))
        : serverFiles;
      return serverManifest(input.includes("/release/") ? "0.3.2" : "0.4.0+5", files);
    }));
    try {
      const response = await serverBuildsRoute.GET(routeCtx("https://neoomsi.com/api/server-builds/"));
      const builds = await response.json() as ServerRelease[];
      expect(builds.map(({ id, version }) => [id, version])).toEqual([["stable", "0.3.2"], ["nightly", "0.4.0+5"]]);
      expect(Object.keys(builds[0].downloads)).toEqual(SERVERS.map(({ key }) => key));
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("rejects missing and unsafe packages and invalid download routes", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(null, { status: 404 }))
      .mockResolvedValueOnce(serverManifest("0.3.2"))
      .mockResolvedValueOnce(new Response(null, { status: 404 }))
      .mockResolvedValueOnce(new Response(null))
      .mockResolvedValueOnce(new Response(null))
      .mockResolvedValueOnce(serverManifest("0.3.2", [...serverFiles, { name: "../outside", size: 3 }]))
      .mockRejectedValueOnce(new Error("Atlas unavailable"));
    vi.stubGlobal("fetch", fetchMock);
    try {
      const request = () => routeCtx(serverUrl, "GET", { key: serverKey });
      expect((await serverRoute.GET(request())).status).toBe(404);
      expect((await serverRoute.GET(request())).status).toBe(404);
      expect((await serverRoute.GET(request())).status).toBe(503);
      expect((await serverRoute.GET(request())).status).toBe(503);
      expect(fetchMock.mock.calls[0][0]).toContain("/release/latest/server_linux_x64");
    } finally {
      vi.unstubAllGlobals();
    }
    const invalid = await serverRoute.HEAD(routeCtx(serverUrl + "?channel=unknown", "HEAD", { key: serverKey }));
    expect(invalid.status).toBe(404);
    expect(invalid.body).toBeNull();
    expect((await serverRoute.HEAD(routeCtx(serverUrl, "HEAD", { key: "nope" }))).status).toBe(404);
    const methodNotAllowed = await serverRoute.ALL(routeCtx(serverUrl, "POST", { key: serverKey }));
    expect(methodNotAllowed.status).toBe(405);
    expect(methodNotAllowed.headers.get("Allow")).toBe("GET, HEAD");
  });
});

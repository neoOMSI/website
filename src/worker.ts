import { INSTALLER_PLATFORMS } from "./lib/installer";
import { REPO, SERVERS } from "./content/data";

const prefix = "/download/installer/";
const serverPrefix = "/download/server/";
const platforms = new Set(Object.values(INSTALLER_PLATFORMS));
const atlas = "https://neo-atlas.tavaria.dev";
const installer = `${atlas}/installer`;
const githubReleases = `https://github.com/${REPO}/releases`;

async function stableServerDownload(key: string): Promise<Response> {
  const build = SERVERS.find((entry) => entry.key === key);
  if (!build) return new Response("Unknown server platform.", { status: 404 });

  try {
    const response = await fetch(`${githubReleases}/latest`, {
      method: "HEAD",
      redirect: "manual",
      signal: AbortSignal.timeout(5000),
    });
    const location = response.headers.get("Location");
    const tag = location && new URL(location, githubReleases).pathname.split("/").pop();
    if (tag && /^v?\d+\.\d+\.\d+$/.test(tag)) {
      const version = tag.replace(/^v/, "");
      return new Response(null, {
        status: 302,
        headers: {
          Location: `${githubReleases}/download/${tag}/neoOMSI-${version}-${build.key}.${build.ext ?? "zip"}`,
          "Cache-Control": "public, max-age=60",
        },
      });
    }
  } catch {
    // Send visitors to GitHub if the latest-release lookup fails.
  }
  return Response.redirect(githubReleases, 302);
}

const fetchJson = (url: string) =>
  fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(5000),
  });

async function installerManifest(platform: string): Promise<Response> {
  const latest = await fetchJson(`${installer}/latest/${platform}`);
  if (latest.status !== 404) return latest;

  const catalog = await fetchJson(installer);
  if (!catalog.ok) return catalog;
  const { versions } = (await catalog.json()) as {
    versions: { version: string; timestamp: string }[];
  };
  const newest = versions.sort(
    (a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp),
  )[0];
  if (!newest) return latest;
  return fetchJson(`${installer}/${encodeURIComponent(newest.version)}/${platform}`);
}

async function releaseNotes(): Promise<Response> {
  try {
    const response = await fetchJson(`${atlas}/release-notes`);
    if (response.ok) {
      return new Response(response.body, {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=60",
        },
      });
    }
  } catch {
    // Atlas did not answer within the request timeout.
  }
  return Response.json({ error: "Release notes are temporarily unavailable." }, {
    status: 503,
    headers: { "Retry-After": "60" },
  });
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const path = new URL(request.url).pathname;
    if (path === "/api/release-notes" && request.method === "GET") return releaseNotes();
    if (path.startsWith(serverPrefix) && (request.method === "GET" || request.method === "HEAD")) {
      return stableServerDownload(path.slice(serverPrefix.length).replace(/\/$/, ""));
    }
    if (!path.startsWith(prefix)) return env.ASSETS.fetch(request);

    const platform = path.slice(prefix.length).replace(/\/$/, "");
    if (!platforms.has(platform)) return new Response("Unknown installer platform.", { status: 404 });
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }

    try {
      const response = await installerManifest(platform);
      if (response.ok) {
        const manifest = (await response.json()) as {
          version: string;
          files: { name: string }[];
        };
        const file = manifest.files.find(({ name }) => /^neoomsi-installer(?:\.exe|\.zip)?$/i.test(name));
        if (file && /^[A-Za-z0-9][A-Za-z0-9.+_-]*$/.test(manifest.version)) {
          const location = `${installer}/${encodeURIComponent(manifest.version)}/${platform}/download/${encodeURIComponent(file.name)}`;
          return new Response(null, {
            status: 302,
            headers: { Location: location, "Cache-Control": "public, max-age=60" },
          });
        }
      }
    } catch {
      // The caller can retry even if Atlas failed to answer or sent invalid JSON.
    }
    return new Response("The installer is temporarily unavailable. Try again shortly.", {
      status: 503,
      headers: { "Retry-After": "60" },
    });
  },
};

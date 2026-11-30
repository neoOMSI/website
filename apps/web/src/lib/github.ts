import { REPO, type Build } from "@neoomsi/brand";
import { compareIsoNewest, formatAgo, formatDate } from "./format";
import {
  fetchWithTimeout,
  parseFetchArgs,
  respondHeadOrGet,
  type FetchOptions,
} from "./http";
import { joinOrigin, url } from "./routes";

export { formatAgo as ago, formatDate as date };

export interface Asset {
  id?: number;
  name: string;
  size: number;
  browser_download_url: string;
}

export interface Release {
  id?: number;
  tag_name: string;
  name: string;
  body: string;
  published_at: string;
  prerelease: boolean;
  draft?: boolean;
  html_url: string;
  assets: Asset[];
}

export interface User {
  id?: number;
  login: string;
  avatar_url: string;
  html_url?: string;
}

export interface Label {
  id?: number;
  name: string;
  color: string;
}

export interface Issue {
  id?: number;
  number: number;
  title: string;
  state: string;
  body: string;
  html_url: string;
  comments: number;
  created_at: string;
  updated_at: string;
  user: User;
  labels: Label[];
  pull_request?: unknown;
}

export interface Comment {
  id?: number;
  user: User;
  created_at: string;
  body: string;
}

export type ReleaseChannel = "stable" | "rc" | "nightly";

export class GitHubError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "GitHubError";
    this.status = status;
  }
}

export async function fetchGitHubDirect<T>(
  path: string,
  token?: string,
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "neoomsi-website",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const r = await fetchWithTimeout(`https://api.github.com/repos/${REPO}/${path}`, {
    headers,
  });

  if (!r.ok) {
    await r.body?.cancel();
    if (r.status === 403 || r.status === 429) {
      throw new GitHubError(
        "GitHub's hourly request limit is reached. Try again later.",
        r.status,
      );
    }
    if (r.status === 404) {
      throw new GitHubError("Not found on GitHub.", 404);
    }
    throw new GitHubError(`GitHub answered ${r.status}.`, r.status);
  }

  return (await r.json()) as T;
}

async function fetchJson<T>(
  endpoint: string,
  signal?: AbortSignal,
): Promise<T> {
  const r = await fetchWithTimeout(endpoint, signal ? { signal } : {});
  if (!r.ok) {
    let message = `Request failed (${r.status}).`;
    try {
      const payload = (await r.json()) as { error?: string };
      if (payload?.error) message = payload.error;
    } catch {
      await r.body?.cancel().catch(() => {});
    }
    throw new GitHubError(message, r.status);
  }
  return (await r.json()) as T;
}

export function fetchReleases(
  originOrOptions?: string | FetchOptions,
  signalArg?: AbortSignal,
): Promise<Release[]> {
  const { origin, signal } = parseFetchArgs(originOrOptions, signalArg);
  return fetchJson<Release[]>(
    joinOrigin(origin, url("/api/github/releases/")),
    signal,
  );
}

export function fetchIssues(
  state: "open" | "closed" | "all" = "open",
  originOrOptions?: string | FetchOptions,
  signalArg?: AbortSignal,
): Promise<Issue[]> {
  const { origin, signal } = parseFetchArgs(originOrOptions, signalArg);
  return fetchJson<Issue[]>(
    joinOrigin(
      origin,
      `${url("/api/github/issues/")}?state=${encodeURIComponent(state)}`,
    ),
    signal,
  );
}

// Content packs share the repository; only engine releases use version tags.
export const isEngineRelease = (release: Release): boolean =>
  /^v?\d+\.\d+\.\d+(?:-|$)/.test(release.tag_name);

export const releaseChannel = (release: Release): ReleaseChannel | undefined => {
  if (!release.prerelease) return "stable";
  if (/-nightly\./i.test(release.tag_name)) return "nightly";
  if (/-rc\.\d+$/i.test(release.tag_name)) return "rc";
  return undefined;
};

export function newestRelease(
  list: Release[],
  channel: ReleaseChannel,
): Release | null {
  const byNewest = (a: Release, b: Release) =>
    compareIsoNewest(a.published_at, b.published_at);

  const matching =
    list.filter((r) => releaseChannel(r) === channel).sort(byNewest)[0] ?? null;

  if (channel === "rc" && matching) {
    const stable =
      list.filter((r) => releaseChannel(r) === "stable").sort(byNewest)[0] ??
      null;
    if (
      stable &&
      Date.parse(matching.published_at) <= Date.parse(stable.published_at)
    ) {
      return null;
    }
  }

  return matching;
}

export const version = (release: Release) => release.tag_name.replace(/^v/, "");

const META_EXT = /\.(sha256|sha512|sig|asc|txt|json|pdb|dsym)$/i;

function matchOs(name: string, family: string): boolean {
  if (family === "Windows") return /(win|windows)/i.test(name);
  if (family === "macOS") return /(mac|macos|darwin|osx)/i.test(name);
  if (family === "Linux") return /linux/i.test(name);
  return false;
}

function matchArch(name: string, arch: string): boolean {
  const lower = name.toLowerCase();
  if (arch === "ARM64" || arch === "Apple silicon") {
    return /(arm64|aarch64|apple[-_]?silicon)/i.test(lower);
  }
  return /(x64|x86_64|amd64|intel)/i.test(lower);
}

export function matchAsset(
  release: Release | undefined,
  build: Build,
): Asset | undefined {
  if (!release) return undefined;
  const isServer = build.key.startsWith("server-");
  const ext = (build.ext ?? "zip").toLowerCase();
  const keyLower = build.key.toLowerCase();
  const expected = `neoomsi-${version(release).toLowerCase()}-${keyLower}.${ext}`;
  const candidates = release.assets.filter((a) => !META_EXT.test(a.name));

  const exact = candidates.find((a) => a.name.toLowerCase() === expected);
  if (exact) return exact;

  const bySuffix = candidates.find((a) => {
    const lower = a.name.toLowerCase();
    return isServer === lower.includes("server") && lower.endsWith(`-${keyLower}.${ext}`);
  });
  if (bySuffix) return bySuffix;

  const byKey = candidates.find((a) => {
    const lower = a.name.toLowerCase();
    return isServer === lower.includes("server") && lower.includes(keyLower);
  });
  if (byKey) return byKey;

  return candidates.find((a) => {
    const lower = a.name.toLowerCase();
    return (
      isServer === lower.includes("server") &&
      matchOs(lower, build.family) &&
      matchArch(lower, build.arch)
    );
  });
}

export function stripReleaseDownloadsSection(body?: string | null): string {
  return body?.split(/^##?\s+Downloads\b/im)[0]?.trimEnd() ?? "";
}

export const megabytes = (bytes: number) => `${(bytes / 1048576).toFixed(0)} MB`;

const API_CACHE_CONTROL =
  "public, s-maxage=120, stale-while-revalidate=600";

interface WorkersCacheStorage {
  default?: Cache;
}

function defaultWorkersCache(): Cache | undefined {
  if (!("caches" in globalThis)) return undefined;
  const storage = (globalThis as { caches?: WorkersCacheStorage }).caches;
  return storage?.default;
}

export async function cachedGitHubProxy(
  cacheUrl: string,
  produce: () => Promise<unknown>,
  request = new Request(cacheUrl, { method: "GET" }),
): Promise<Response> {
  const cacheKey = new Request(cacheUrl, { method: "GET" });
  let cache: Cache | undefined;
  try {
    cache = defaultWorkersCache();
    if (cache) {
      const hit = await cache.match(cacheKey);
      if (hit) {
        const res = respondHeadOrGet(request, hit.body, {
          status: hit.status,
          statusText: hit.statusText,
          headers: hit.headers,
        });
        if (request.method === "HEAD") await hit.body?.cancel();
        return res;
      }
    }
  } catch {
    // Ignore cache lookup failures outside Cloudflare Workers.
  }

  try {
    const data = await produce();
    const json = JSON.stringify(data);
    const byteLength = new TextEncoder().encode(json).byteLength;
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Length": String(byteLength),
      "Cache-Control": API_CACHE_CONTROL,
    };
    if (cache) {
      try {
        const cacheable = new Response(json, { status: 200, headers });
        await cache.put(cacheKey, cacheable);
      } catch {
        // Ignore cache write errors.
      }
    }
    return respondHeadOrGet(request, json, { status: 200, headers });
  } catch (err) {
    const isGitHubErr = err instanceof GitHubError;
    const status = isGitHubErr
      ? err.status === 403 || err.status === 429 || err.status === 404
        ? err.status
        : 502
      : 502;
    const message = isGitHubErr
      ? err.message
      : "Could not reach GitHub. Try again shortly.";
    return respondHeadOrGet(request, JSON.stringify({ error: message }), {
      status,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }
}

import { compareIsoNewest } from "./format";
import { fetchWithTimeout, parseFetchArgs, type FetchOptions } from "./http";
import { joinOrigin, url } from "./routes";

export const ATLAS_ORIGIN = "https://neo-atlas.tavaria.dev";

export interface AtlasRelease {
  version: string;
  branch: string;
  timestamp: string;
  changelog: string | null;
}

export function branchLabel(branch: string): string | null {
  if (branch === "release") return "Stable";
  if (branch === "rc") return "Release candidate";
  if (branch === "nightly") return "Nightly";
  return null;
}

export function sortAtlasReleases<T extends { timestamp: string }>(list: T[]): T[] {
  if (!Array.isArray(list)) return [];
  return [...list].sort((a, b) => compareIsoNewest(a.timestamp, b.timestamp));
}

export async function fetchAtlasReleases(
  originOrOptions?: string | FetchOptions,
  signalArg?: AbortSignal,
): Promise<AtlasRelease[]> {
  const { origin, signal } = parseFetchArgs(originOrOptions, signalArg);
  const endpoint = joinOrigin(origin, url("/api/release-notes/"));
  const response = await fetchWithTimeout(
    endpoint,
    signal ? { signal } : {},
  );
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error("Could not load releases from Atlas.");
  }
  const payload = (await response.json()) as { versions?: unknown };
  if (!Array.isArray(payload?.versions)) {
    throw new Error("Could not load releases from Atlas.");
  }
  return sortAtlasReleases(payload.versions as AtlasRelease[]);
}

export function latestAtlasReleaseFromList(
  list: AtlasRelease[],
): AtlasRelease | null {
  const ordered = sortAtlasReleases(list);
  return ordered.find((release) => release.branch === "release") ?? ordered[0] ?? null;
}

export async function latestAtlasRelease(
  originOrOptions?: string | FetchOptions,
  signalArg?: AbortSignal,
): Promise<AtlasRelease | null> {
  const releases = await fetchAtlasReleases(originOrOptions, signalArg);
  return latestAtlasReleaseFromList(releases);
}

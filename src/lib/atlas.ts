import { url } from "./routes";

export interface AtlasRelease {
  version: string;
  branch: string;
  timestamp: string;
  changelog: string | null;
}

export async function atlasReleases(): Promise<AtlasRelease[]> {
  const response = await fetch(url("/api/release-notes"));
  if (!response.ok) throw new Error("Could not load releases from Atlas.");
  const { versions } = (await response.json()) as { versions: AtlasRelease[] };
  return versions.sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
}

export async function latestAtlasRelease(): Promise<AtlasRelease | null> {
  const releases = await atlasReleases();
  return releases.find((release) => release.branch === "release") ?? releases[0] ?? null;
}

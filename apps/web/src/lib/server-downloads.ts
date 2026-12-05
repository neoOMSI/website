import { compareIsoNewest } from "./format";
import { ATLAS_ORIGIN } from "./atlas";
import { DEFAULT_FETCH_TIMEOUT_MS } from "./http";
import { url } from "./routes";

export const SERVER_CHANNELS = [
  { id: "stable", label: "Stable", branch: "release" },
  { id: "rc", label: "Release candidate", branch: "rc" },
  { id: "nightly", label: "Nightly", branch: "nightly" },
] as const;

export const SERVER_PLATFORMS = new Map([
  ["server-windows-x64", "server_win_x64"],
  ["server-windows-arm64", "server_win_arm64"],
  ["server-linux-x64", "server_linux_x64"],
  ["server-linux-arm64", "server_linux_arm64"],
]);

const VERSION = /^[A-Za-z0-9][A-Za-z0-9.+_-]{0,127}$/;
const PATH_PART = /^[^\\/:*?"<>|\x00-\x1f\x7f]+$/;

export type ServerChannel = typeof SERVER_CHANNELS[number];

export interface ServerManifest {
  version: string;
  timestamp: string;
  files: { name: string; size: number; sha256?: string }[];
}

export interface ServerRelease {
  id: ServerChannel["id"];
  label: string;
  version: string;
  downloads: Record<string, number>;
}

export const validServerVersion = (value: string) => VERSION.test(value) && value !== "latest";

export function serverDownloadPath(key: string, release: ServerRelease): string {
  const inputs = new URLSearchParams({ channel: release.id, version: release.version });
  return `${url(`/download/server/${key}/`)}?${inputs}`;
}

export function serverFileUrl(channel: ServerChannel, platform: string, version: string, name: string): string {
  const path = name.split("/").map(encodeURIComponent).join("/");
  return `${ATLAS_ORIGIN}/${channel.branch}/${encodeURIComponent(version)}/${platform}/download/${path}`;
}

async function fileAvailable(
  channel: ServerChannel,
  platform: string,
  manifest: ServerManifest,
  name: string,
): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DEFAULT_FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(serverFileUrl(channel, platform, manifest.version, name), {
      method: "HEAD",
      signal: controller.signal,
    });
    await response.body?.cancel();
    if (response.status === 404) return false;
    if (!response.ok) throw new Error(`Atlas returned HTTP ${response.status}`);
    return true;
  } finally {
    clearTimeout(timer);
  }
}

async function readManifest(target: string): Promise<ServerManifest | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DEFAULT_FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(target, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) {
      await response.body?.cancel();
      if (response.status === 404) return null;
      throw new Error(`Atlas returned HTTP ${response.status}`);
    }
    return await response.json() as ServerManifest;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchServerManifest(
  channel: ServerChannel,
  platform: string,
  version = "latest",
): Promise<ServerManifest | null> {
  const manifest = await readManifest(
    `${ATLAS_ORIGIN}/${channel.branch}/${encodeURIComponent(version)}/${platform}`,
  );
  if (!manifest) return null;
  if (
    typeof manifest.version !== "string" ||
    !validServerVersion(manifest.version) ||
    (version !== "latest" && version !== manifest.version) ||
    typeof manifest.timestamp !== "string" ||
    !Number.isFinite(Date.parse(manifest.timestamp)) ||
    !Array.isArray(manifest.files) ||
    manifest.files.length > 40
  ) {
    throw new Error("Invalid Atlas server manifest");
  }

  const names = new Set<string>();
  for (const file of manifest.files) {
    if (!file || typeof file.name !== "string" || file.name.length > 512 ||
        !file.name.split("/").every((part) => PATH_PART.test(part) && !/[. ]$/.test(part)) ||
        !Number.isSafeInteger(file.size) || file.size < 0) {
      throw new Error("Invalid Atlas server file");
    }
    const name = file.name.toLowerCase();
    if (names.has(name)) throw new Error("Duplicate Atlas server file");
    names.add(name);
  }
  for (const name of names) {
    const parts = name.split("/");
    if (parts.slice(1).some((_, index) => names.has(parts.slice(0, index + 1).join("/")))) {
      throw new Error("Conflicting Atlas server paths");
    }
  }

  const windows = platform.startsWith("server_win_");
  if (!names.has(windows ? "neoomsi.exe" : "neoomsi") ||
      !names.has(windows ? "start.cmd" : "start.sh") ||
      !names.has(".neocontent") ||
      (!windows && !["neoomsi", "start.sh", ".neocontent"].every((name) =>
        manifest.files.some((file) => file.name === name)
      ))) {
    throw new Error("Atlas server package is incomplete");
  }
  return manifest;
}

export async function serverFilesAvailable(
  channel: ServerChannel,
  platform: string,
  manifest: ServerManifest,
  names: string[],
): Promise<boolean> {
  const available = await Promise.all(names.map((name) => fileAvailable(channel, platform, manifest, name)));
  return available.every(Boolean);
}

export async function fetchServerReleases(): Promise<ServerRelease[]> {
  const results = await Promise.allSettled(
    SERVER_CHANNELS.flatMap((channel) => Array.from(SERVER_PLATFORMS, async ([key, platform]) => {
      const manifest = await fetchServerManifest(channel, platform);
      const binary = manifest?.files.find(({ name }) => /^(neoomsi|neoomsi\.exe)$/i.test(name));
      if (!manifest || !binary || !(await serverFilesAvailable(channel, platform, manifest, [binary.name]))) {
        return null;
      }
      return { channel, key, manifest };
    })),
  );
  const available = results.flatMap((item) =>
    item.status === "fulfilled" && item.value
      ? [item.value]
      : [],
  );
  if (!available.length && results.some((item) => item.status === "rejected")) {
    throw new Error("Could not load server downloads from Atlas");
  }
  return SERVER_CHANNELS.flatMap(({ id, label }) => {
    const builds = available.filter(({ channel }) => channel.id === id);
    builds.sort((a, b) => compareIsoNewest(a.manifest.timestamp, b.manifest.timestamp));
    const version = builds[0]?.manifest.version;
    if (!version) return [];
    const downloads = Object.fromEntries(builds
      .filter(({ manifest }) => manifest.version === version)
      .map(({ key, manifest }) => [key, manifest.files.reduce((size, file) => size + file.size, 0)]));
    return [{ id, label, version, downloads }];
  });
}

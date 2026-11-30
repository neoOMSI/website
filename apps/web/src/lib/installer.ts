import { SERVERS, type Build } from "@neoomsi/brand";
import { ATLAS_ORIGIN } from "./atlas";
import { detectDesktopOs, isUnsupportedDevice } from "./platform";
import { GITHUB_RELEASES_URL, url } from "./routes";

export const INSTALLER_ORIGIN = `${ATLAS_ORIGIN}/installer`;

export const INSTALLER_PLATFORMS: Readonly<Record<string, string>> = {
  "windows-x64": "win_x64",
  "windows-arm64": "win_arm64",
  "macos-x64": "mac_x64",
  "macos-arm64": "mac_arm64",
  "linux-x64": "linux_x64",
  "linux-arm64": "linux_arm64",
};

const VALID_INSTALLER_PLATFORMS = new Set(Object.values(INSTALLER_PLATFORMS));
const INSTALLER_FILE_RE = /^neoomsi-installer(?:\.exe|\.zip)?$/i;
const INSTALLER_VERSION_RE = /^[A-Za-z0-9][A-Za-z0-9.+_-]*$/;
const STABLE_TAG_RE = /^v?\d+\.\d+\.\d+$/;

export interface InstallerNavigator {
  userAgent: string;
  maxTouchPoints: number;
  userAgentData?: {
    mobile: boolean;
    platform: string;
    getHighEntropyValues(hints: string[]): Promise<{
      architecture?: string;
      bitness?: string;
    }>;
  };
}

export function installerPath(buildKey: string): string | undefined {
  const platform = INSTALLER_PLATFORMS[buildKey];
  return platform ? url(`/download/installer/${platform}/`) : undefined;
}

export function isValidInstallerPlatform(platform: string): boolean {
  return VALID_INSTALLER_PLATFORMS.has(platform);
}

export function resolveInstallerDownloadUrl(
  platform: string,
  manifest: { version?: unknown; files?: unknown },
): string | null {
  if (!isValidInstallerPlatform(platform)) return null;
  if (
    typeof manifest.version !== "string" ||
    !INSTALLER_VERSION_RE.test(manifest.version) ||
    !Array.isArray(manifest.files)
  ) {
    return null;
  }

  const file = manifest.files.find(
    (entry): entry is { name: string } =>
      typeof entry === "object" &&
      entry !== null &&
      typeof (entry as { name?: unknown }).name === "string" &&
      INSTALLER_FILE_RE.test((entry as { name: string }).name),
  );
  if (!file) return null;

  return `${INSTALLER_ORIGIN}/${encodeURIComponent(manifest.version)}/${platform}/download/${encodeURIComponent(file.name)}`;
}

export function findServerBuild(key: string): Build | undefined {
  return SERVERS.find((entry) => entry.key === key);
}

export function resolveServerDownloadUrl(
  build: Build,
  latestLocation: string | null,
): string {
  if (latestLocation) {
    try {
      const tag = new URL(latestLocation, GITHUB_RELEASES_URL).pathname
        .split("/")
        .pop();
      if (tag && STABLE_TAG_RE.test(tag)) {
        const version = tag.replace(/^v/, "");
        return `${GITHUB_RELEASES_URL}/download/${tag}/neoOMSI-${version}-${build.key}.${build.ext ?? "zip"}`;
      }
    } catch {
      // Fall back to GitHub releases if the redirect Location header is invalid.
    }
  }
  return GITHUB_RELEASES_URL;
}

export async function detectInstaller({
  userAgent,
  maxTouchPoints,
  userAgentData,
}: InstallerNavigator): Promise<string | undefined> {
  if (isUnsupportedDevice(userAgent, maxTouchPoints, userAgentData?.mobile)) {
    return;
  }

  const os = detectDesktopOs(userAgentData?.platform || userAgent);
  if (!os) return;

  if (userAgentData) {
    try {
      const { architecture, bitness } = await userAgentData.getHighEntropyValues([
        "architecture",
        "bitness",
      ]);
      if (bitness === "64" && architecture === "arm") return `${os}-arm64`;
      if (bitness === "64" && architecture === "x86") return `${os}-x64`;
      if (bitness === "32") return;
    } catch {
      // The browser may withhold architecture details.
    }
  }

  if (/aarch64|arm64/i.test(userAgent)) return `${os}-arm64`;
  // Apple silicon browsers can report Intel in their legacy user agent.
  if (os !== "macos" && /Win64|WOW64|x86_64|amd64|\bx64\b/i.test(userAgent)) {
    return `${os}-x64`;
  }
}

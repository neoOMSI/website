export const INSTALLER_PLATFORMS: Readonly<Record<string, string>> = {
  "windows-x64": "win_x64",
  "windows-arm64": "win_arm64",
  "macos-x64": "mac_x64",
  "macos-arm64": "mac_arm64",
  "linux-x64": "linux_x64",
  "linux-arm64": "linux_arm64",
};

interface InstallerNavigator {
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

export async function detectInstaller({
  userAgent,
  maxTouchPoints,
  userAgentData,
}: InstallerNavigator): Promise<string | undefined> {
  if (userAgentData?.mobile || /Android|iPhone|iPad|iPod|Mobile|CrOS/i.test(userAgent)) return;
  // An iPad requesting desktop sites can identify itself as a Mac.
  if (/Macintosh/i.test(userAgent) && maxTouchPoints > 1) return;

  const platform = userAgentData?.platform || userAgent;
  const os = /Windows/i.test(platform) ? "windows"
    : /macOS|Macintosh|Mac OS X/i.test(platform) ? "macos"
    : /Linux/i.test(platform) ? "linux"
    : undefined;
  if (!os) return;

  if (userAgentData) {
    try {
      const { architecture, bitness } = await userAgentData.getHighEntropyValues(["architecture", "bitness"]);
      if (bitness === "64" && architecture === "arm") return `${os}-arm64`;
      if (bitness === "64" && architecture === "x86") return `${os}-x64`;
      if (bitness === "32") return;
    } catch {
      // The browser may withhold architecture details.
    }
  }

  if (/aarch64|arm64/i.test(userAgent)) return `${os}-arm64`;
  // Apple silicon browsers can report Intel in their legacy user agent.
  if (os !== "macos" && /Win64|WOW64|x86_64|amd64|\bx64\b/i.test(userAgent)) return `${os}-x64`;
}

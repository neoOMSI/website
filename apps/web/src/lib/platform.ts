import { PLATFORMS, type Build } from "@neoomsi/brand";

export type DesktopOs = "windows" | "macos" | "linux";

export function isUnsupportedDevice(
  ua: string,
  maxTouchPoints = 0,
  mobile?: boolean,
): boolean {
  if (mobile) return true;
  if (/Android|iPhone|iPad|iPod|Mobile|CrOS/i.test(ua)) return true;
  // An iPad requesting desktop sites can identify itself as a Mac.
  if (/Macintosh/i.test(ua) && maxTouchPoints > 1) return true;
  return false;
}

export function detectDesktopOs(platform: string): DesktopOs | undefined {
  if (/Windows/i.test(platform)) return "windows";
  if (/macOS|Macintosh|Mac OS X/i.test(platform)) return "macos";
  if (/Linux/i.test(platform)) return "linux";
  return undefined;
}

export function detectDesktopFamilyBuild(nav: {
  userAgent: string;
  maxTouchPoints: number;
  userAgentData?: { mobile?: boolean; platform?: string };
}): Build | undefined {
  if (isUnsupportedDevice(nav.userAgent, nav.maxTouchPoints, nav.userAgentData?.mobile)) {
    return undefined;
  }
  const os = detectDesktopOs(nav.userAgentData?.platform || nav.userAgent);
  if (!os) return undefined;
  const family = os === "windows" ? "Windows" : os === "macos" ? "macOS" : "Linux";
  return PLATFORMS.find((p) => p.family === family);
}

export function detectVisitorDesktopFamily(): Build | undefined {
  if (typeof navigator === "undefined") return undefined;
  const userAgentData = (
    navigator as Navigator & {
      userAgentData?: { mobile?: boolean; platform?: string };
    }
  ).userAgentData;
  return detectDesktopFamilyBuild({
    userAgent: navigator.userAgent,
    maxTouchPoints: navigator.maxTouchPoints,
    userAgentData,
  });
}

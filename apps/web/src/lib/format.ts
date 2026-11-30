export function compareIsoNewest(a: string, b: string): number {
  return Date.parse(b) - Date.parse(a);
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { dateStyle: "long" });

export function formatAgo(iso: string): string {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  for (const [n, unit] of [
    [31536000, "year"],
    [2592000, "month"],
    [86400, "day"],
    [3600, "hour"],
    [60, "minute"],
  ] as const) {
    if (s >= n) {
      const k = Math.floor(s / n);
      return `${k} ${unit}${k > 1 ? "s" : ""} ago`;
    }
  }
  return "just now";
}

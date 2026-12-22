import { DISCORD, DOCS, SITE } from "@neoomsi/brand";

export const BASE = "/";

export type DocKey =
  | "SYSTEM_REQUIREMENTS"
  | "USER_GUIDE"
  | "INSTALLER"
  | "LINUX_CONTROLLER_AXES"
  | "COMPATIBILITY"
  | "SERVER"
  | "HTMLTEXTURE"
  | "TROLLEYBUSES";

export const url = (path: string) => BASE + path.replace(/^\/+/, "");

export const absolute = (path: string) => SITE + path.replace(/^\/+/, "");

export const joinOrigin = (origin: string | undefined, path: string) =>
  origin ? `${origin.replace(/\/+$/, "")}${path}` : path;

export function normalizePathname(path: string): string {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}` : "/";
}

export function isActiveRoute(currentPath: string, route?: string): boolean {
  if (!route) return false;
  const current = normalizePathname(currentPath);
  const target = normalizePathname(route);
  if (target === "/") return current === "/";
  return current === target || current.startsWith(`${target}/`);
}

export function docPath(file: DocKey): string {
  const doc = DOCS.find((d) => d.file === file);
  if (!doc) throw new Error(`Unknown documentation key: ${file}`);
  return url(`/docs${doc.path}`);
}

export interface NavItem {
  label: string;
  href: string;
  route?: string;
  external?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: url("/"), route: "/" },
  { label: "Download", href: url("/download/"), route: "/download" },
  { label: "FAQ", href: url("/faq/"), route: "/faq" },
  { label: "Docs", href: url("/docs/"), route: "/docs" },
  { label: "Releases", href: url("/releases/"), route: "/releases" },
  { label: "Issues", href: url("/issues/"), route: "/issues" },
  { label: "Discord", href: DISCORD, external: true },
];

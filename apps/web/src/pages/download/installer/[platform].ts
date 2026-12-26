import type { APIRoute } from "astro";
import { sortAtlasReleases } from "../../../lib/atlas";
import {
  fetchWithTimeout,
  methodNotAllowed,
  respondHeadOrGet,
} from "../../../lib/http";
import {
  INSTALLER_ORIGIN,
  isValidInstallerPlatform,
  resolveInstallerAsset,
  type InstallerAsset,
} from "../../../lib/installer";
import { url } from "../../../lib/routes";

export const prerender = false;

const fetchJson = (target: string) =>
  fetchWithTimeout(target, { headers: { Accept: "application/json" } });

async function installerManifest(platform: string): Promise<Response | null> {
  const latest = await fetchJson(`${INSTALLER_ORIGIN}/latest/${platform}`);
  if (latest.status !== 404) return latest;
  await latest.body?.cancel();

  const catalog = await fetchJson(INSTALLER_ORIGIN);
  if (!catalog.ok) return catalog;
  const payload = (await catalog.json()) as { versions?: unknown };
  if (!Array.isArray(payload?.versions)) return null;

  const newest = sortAtlasReleases(
    payload.versions.filter(
      (v): v is { version: string; timestamp: string } =>
        typeof v === "object" &&
        v !== null &&
        typeof (v as { version?: unknown }).version === "string" &&
        typeof (v as { timestamp?: unknown }).timestamp === "string",
    ),
  )[0];
  if (!newest) return null;
  return fetchJson(
    `${INSTALLER_ORIGIN}/${encodeURIComponent(newest.version)}/${platform}`,
  );
}

async function installerAssetError({ location, size }: InstallerAsset): Promise<string | null> {
  const response = await fetchWithTimeout(location, { method: "HEAD" });
  await response.body?.cancel();
  if (!response.ok) return String(response.status);
  if (response.status !== 200) return "invalid";

  const length = response.headers.get("Content-Length");
  if (length !== null && (Number(length) === 0 || (size !== undefined && Number(length) !== size))) {
    return "invalid";
  }

  // Atlas may redirect to object storage, which serves binary files without
  // Content-Disposition. Don't mistake a successful HTML error page for a file.
  const type = response.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
  const disposition = response.headers.get("Content-Disposition") ?? "";
  if (/^attachment(?:;|$)/i.test(disposition)) return null;
  if (size === undefined || Number(length) !== size) return "invalid";
  if (type === "application/octet-stream") return null;
  if (location.endsWith(".exe") && type === "application/x-msdownload") return null;
  if (location.endsWith(".zip") && type === "application/zip") return null;
  return "invalid";
}

const handleInstaller: APIRoute = async ({ params, request }) => {
  const platform = params.platform ?? "";
  if (!isValidInstallerPlatform(platform)) {
    return respondHeadOrGet(request, "Unknown installer platform.", {
      status: 404,
    });
  }

  let failure = "invalid";
  try {
    const response = await installerManifest(platform);
    if (response?.ok) {
      const manifest = (await response.json()) as {
        version?: unknown;
        files?: unknown;
      };
      const asset = resolveInstallerAsset(platform, manifest);
      const assetError = asset ? await installerAssetError(asset) : "invalid";
      if (asset && assetError === null) {
        return new Response(null, {
          status: 302,
          headers: {
            Location: asset.location,
            "Cache-Control": "public, max-age=60",
          },
        });
      }
      failure = assetError ?? "invalid";
    } else if (response) {
      failure = String(response.status);
      await response.body?.cancel();
    }
  } catch (error) {
    failure = error instanceof Error && error.name === "TimeoutError"
      ? "timeout"
      : "unavailable";
  }

  if (request.method === "HEAD") {
    return new Response(null, {
      status: 503,
      headers: { "Cache-Control": "no-store", "Retry-After": "60" },
    });
  }

  const query = new URLSearchParams({ installer_error: failure });
  return new Response(null, {
    status: 303,
    headers: {
      Location: url(`/download/?${query}#installer-downloads`),
      "Cache-Control": "no-store",
    },
  });
};

export const GET = handleInstaller;
export const HEAD = handleInstaller;

export const ALL: APIRoute = ({ params }) => {
  if (!isValidInstallerPlatform(params.platform ?? "")) {
    return new Response("Unknown installer platform.", { status: 404 });
  }
  return methodNotAllowed();
};

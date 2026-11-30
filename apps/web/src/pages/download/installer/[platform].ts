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
  resolveInstallerDownloadUrl,
} from "../../../lib/installer";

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

const handleInstaller: APIRoute = async ({ params, request }) => {
  const platform = params.platform ?? "";
  if (!isValidInstallerPlatform(platform)) {
    return respondHeadOrGet(request, "Unknown installer platform.", {
      status: 404,
    });
  }

  try {
    const response = await installerManifest(platform);
    if (response?.ok) {
      const manifest = (await response.json()) as {
        version?: unknown;
        files?: unknown;
      };
      const location = resolveInstallerDownloadUrl(platform, manifest);
      if (location) {
        return new Response(null, {
          status: 302,
          headers: {
            Location: location,
            "Cache-Control": "public, max-age=60",
          },
        });
      }
    } else if (response) {
      await response.body?.cancel();
    }
  } catch {
    // The caller can retry even if Atlas failed to answer or sent invalid JSON.
  }

  return respondHeadOrGet(
    request,
    "The installer is temporarily unavailable. Try again shortly.",
    {
      status: 503,
      headers: { "Retry-After": "60" },
    },
  );
};

export const GET = handleInstaller;
export const HEAD = handleInstaller;

export const ALL: APIRoute = ({ params }) => {
  if (!isValidInstallerPlatform(params.platform ?? "")) {
    return new Response("Unknown installer platform.", { status: 404 });
  }
  return methodNotAllowed();
};

import type { APIRoute } from "astro";
import {
  fetchWithTimeout,
  methodNotAllowed,
  respondHeadOrGet,
} from "../../../lib/http";
import { findServerBuild, resolveServerDownloadUrl } from "../../../lib/installer";
import { GITHUB_RELEASES_URL } from "../../../lib/routes";

export const prerender = false;

const handleServer: APIRoute = async ({ params, request }) => {
  const build = findServerBuild(params.key ?? "");
  if (!build) {
    return respondHeadOrGet(request, "Unknown server platform.", {
      status: 404,
    });
  }

  let location: string | null = null;
  try {
    const response = await fetchWithTimeout(`${GITHUB_RELEASES_URL}/latest`, {
      method: "HEAD",
      redirect: "manual",
    });
    location = response.headers.get("Location");
    await response.body?.cancel();
  } catch {
    // Send visitors to GitHub if the latest-release lookup fails.
  }

  const target = resolveServerDownloadUrl(build, location);
  const headers: Record<string, string> = { Location: target };
  if (target !== GITHUB_RELEASES_URL) {
    headers["Cache-Control"] = "public, max-age=60";
  }

  return new Response(null, { status: 302, headers });
};

export const GET = handleServer;
export const HEAD = handleServer;

export const ALL: APIRoute = ({ params }) => {
  if (!findServerBuild(params.key ?? "")) {
    return new Response("Unknown server platform.", { status: 404 });
  }
  return methodNotAllowed();
};

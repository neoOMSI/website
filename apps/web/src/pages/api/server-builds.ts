import type { APIRoute } from "astro";
import { methodNotAllowed, respondHeadOrGet } from "../../lib/http";
import { fetchServerReleases } from "../../lib/server-downloads";

export const prerender = false;

const handle: APIRoute = async ({ request }) => {
  try {
    return respondHeadOrGet(request, JSON.stringify(await fetchServerReleases()), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=60",
      },
    });
  } catch {
    return respondHeadOrGet(request, "Server downloads are temporarily unavailable.", {
      status: 503,
      headers: { "Retry-After": "60" },
    });
  }
};

export const GET = handle;
export const HEAD = handle;
export const ALL: APIRoute = () => methodNotAllowed();

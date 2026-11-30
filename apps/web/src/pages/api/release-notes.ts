import type { APIRoute } from "astro";
import { ATLAS_ORIGIN } from "../../lib/atlas";
import {
  fetchWithTimeout,
  methodNotAllowed,
  respondHeadOrGet,
} from "../../lib/http";

export const prerender = false;

const handleReleaseNotes: APIRoute = async ({ request }) => {
  try {
    const response = await fetchWithTimeout(`${ATLAS_ORIGIN}/release-notes`, {
      headers: { Accept: "application/json" },
    });
    if (response.ok) {
      if (request.method === "HEAD") {
        await response.body?.cancel();
      }
      return respondHeadOrGet(request, response.body, {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=60",
        },
      });
    }
    await response.body?.cancel();
  } catch {
    // Atlas did not answer within the request timeout.
  }

  return respondHeadOrGet(
    request,
    JSON.stringify({ error: "Release notes are temporarily unavailable." }),
    {
      status: 503,
      headers: {
        "Content-Type": "application/json",
        "Retry-After": "60",
      },
    },
  );
};

export const GET = handleReleaseNotes;
export const HEAD = handleReleaseNotes;
export const ALL: APIRoute = () => methodNotAllowed();

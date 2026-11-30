import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import {
  cachedGitHubProxy,
  fetchGitHubDirect,
  isEngineRelease,
  type Release,
} from "../../../lib/github";
import { methodNotAllowed } from "../../../lib/http";
import { url } from "../../../lib/routes";

export const prerender = false;

const handleReleases: APIRoute = async ({ request }) => {
  const token = (env as { GITHUB_TOKEN?: string } | undefined)?.GITHUB_TOKEN;
  const cacheUrl = new URL(url("/api/github/releases/"), request.url).href;
  return cachedGitHubProxy(
    cacheUrl,
    async () => {
      const all: Release[] = [];
      for (let page = 1; page <= 10; page++) {
        const batch = await fetchGitHubDirect<Release[]>(
          `releases?per_page=100&page=${page}`,
          token,
        );
        all.push(...batch.filter((r) => !r.draft && isEngineRelease(r)));
        if (batch.length < 100) break;
      }
      return all;
    },
    request,
  );
};

export const GET = handleReleases;
export const HEAD = handleReleases;
export const ALL: APIRoute = () => methodNotAllowed();

import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import {
  cachedGitHubProxy,
  fetchGitHubDirect,
  type Issue,
} from "../../../lib/github";
import { methodNotAllowed, respondHeadOrGet } from "../../../lib/http";
import { url } from "../../../lib/routes";

export const prerender = false;

const VALID_STATES = new Set(["open", "closed", "all"]);

const handleIssues: APIRoute = async ({ request, url: reqUrl }) => {
  const state = reqUrl.searchParams.get("state") ?? "open";
  if (!VALID_STATES.has(state)) {
    return respondHeadOrGet(
      request,
      JSON.stringify({ error: "Invalid issue state." }),
      {
        status: 400,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      },
    );
  }

  const token = (env as { GITHUB_TOKEN?: string } | undefined)?.GITHUB_TOKEN;
  const cacheUrl = new URL(
    `${url("/api/github/issues/")}?state=${encodeURIComponent(state)}`,
    request.url,
  ).href;

  return cachedGitHubProxy(
    cacheUrl,
    async () => {
      const items = await fetchGitHubDirect<Issue[]>(
        `issues?state=${state}&per_page=100&sort=updated`,
        token,
      );
      return items.filter((i) => !i.pull_request);
    },
    request,
  );
};

export const GET = handleIssues;
export const HEAD = handleIssues;
export const ALL: APIRoute = () => methodNotAllowed();

import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import {
  cachedGitHubProxy,
  fetchGitHubDirect,
  GitHubError,
  type Comment,
  type Issue,
} from "../../../../lib/github";
import { methodNotAllowed, respondHeadOrGet } from "../../../../lib/http";
import { url } from "../../../../lib/routes";

export const prerender = false;

const handleIssue: APIRoute = async ({ params, request }) => {
  const num = params.number ?? "";
  if (!/^\d+$/.test(num)) {
    return respondHeadOrGet(
      request,
      JSON.stringify({ error: "Invalid issue number." }),
      {
        status: 400,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      },
    );
  }

  const token = (env as { GITHUB_TOKEN?: string } | undefined)?.GITHUB_TOKEN;
  const cacheUrl = new URL(url(`/api/github/issues/${num}/`), request.url).href;

  return cachedGitHubProxy(
    cacheUrl,
    async () => {
      const [issue, comments] = await Promise.all([
        fetchGitHubDirect<Issue>(`issues/${num}`, token),
        fetchGitHubDirect<Comment[]>(`issues/${num}/comments?per_page=100`, token),
      ]);
      if (issue.pull_request) {
        throw new GitHubError("Issue not found.", 404);
      }
      return { issue, comments };
    },
    request,
  );
};

export const GET = handleIssue;
export const HEAD = handleIssue;
export const ALL: APIRoute = () => methodNotAllowed();

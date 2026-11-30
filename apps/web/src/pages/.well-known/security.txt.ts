import type { APIRoute } from "astro";
import { REPO } from "@neoomsi/brand";
import { absolute } from "../../lib/routes";

export const prerender = true;

export const GET: APIRoute = () => {
  const expires = new Date(Date.now() + 365 * 86_400_000).toISOString();
  const body = `Contact: https://github.com/${REPO}/security/advisories/new
Expires: ${expires}
Preferred-Languages: en, de
Canonical: ${absolute(".well-known/security.txt")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

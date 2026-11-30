import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import type { APIRoute } from "astro";

export const prerender = true;

const require = createRequire(import.meta.url);

export const GET: APIRoute = () => {
  const ico = readFileSync(
    require.resolve("@neoomsi/brand/assets/icons/app/neoomsi.ico"),
  );
  return new Response(new Uint8Array(ico), {
    headers: { "Content-Type": "image/x-icon" },
  });
};

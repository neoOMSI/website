import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import type { APIRoute } from "astro";

export const prerender = true;

const require = createRequire(import.meta.url);

export const GET: APIRoute = () => {
  const png = readFileSync(
    require.resolve("@neoomsi/brand/assets/icons/app/neoomsi-512.png"),
  );
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};

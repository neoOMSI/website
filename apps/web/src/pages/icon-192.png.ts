import { createRequire } from "node:module";
import type { APIRoute } from "astro";
import sharp from "sharp";

export const prerender = true;

const require = createRequire(import.meta.url);

export const GET: APIRoute = async () => {
  const png = await sharp(
    require.resolve("@neoomsi/brand/assets/icons/app/neoomsi-512.png"),
  )
    .resize(192)
    .png()
    .toBuffer();

  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};

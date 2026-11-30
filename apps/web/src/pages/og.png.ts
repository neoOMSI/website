import { createRequire } from "node:module";
import type { APIRoute } from "astro";
import sharp from "sharp";
import { OG_IMAGE } from "../lib/seo";

export const prerender = true;

const require = createRequire(import.meta.url);

export const GET: APIRoute = async () => {
  const { width, height } = OG_IMAGE;
  const mark = await sharp(
    require.resolve("@neoomsi/brand/assets/icons/app/neoomsi-512.png"),
  )
    .trim()
    .resize({ height: 220 })
    .png()
    .toBuffer();

  const wordmark = await sharp(
    require.resolve("@neoomsi/brand/assets/logos/wordmark-gradient-dark.png"),
  )
    .trim()
    .resize({ width: 600 })
    .png()
    .toBuffer();

  const [m, w] = await Promise.all([
    sharp(mark).metadata(),
    sharp(wordmark).metadata(),
  ]);

  const gap = 64;
  const markWidth = m.width ?? 220;
  const markHeight = m.height ?? 220;
  const wordmarkWidth = w.width ?? 600;
  const wordmarkHeight = w.height ?? 120;
  const left = Math.round((width - markWidth - gap - wordmarkWidth) / 2);

  const output = await sharp({
    create: { width, height, channels: 3, background: "#171614" },
  })
    .composite([
      { input: mark, left, top: Math.round((height - markHeight) / 2) },
      {
        input: wordmark,
        left: left + markWidth + gap,
        top: Math.round((height - wordmarkHeight) / 2),
      },
    ])
    .png()
    .toBuffer();

  return new Response(new Uint8Array(output), {
    headers: { "Content-Type": "image/png" },
  });
};

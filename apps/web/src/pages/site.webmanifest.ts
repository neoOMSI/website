import type { APIRoute } from "astro";
import { url } from "../lib/routes";
import { DESCRIPTION } from "../lib/seo";

export const prerender = true;

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: "neoOMSI",
        short_name: "neoOMSI",
        description: DESCRIPTION,
        start_url: url("/"),
        scope: url("/"),
        display: "standalone",
        background_color: "#171614",
        theme_color: "#171614",
        icons: [
          {
            src: url("/icon-192.png"),
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: url("/icon-512.png"),
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      null,
      2,
    ),
    {
      headers: { "Content-Type": "application/manifest+json; charset=utf-8" },
    },
  );

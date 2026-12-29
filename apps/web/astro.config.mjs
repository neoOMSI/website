import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import preact from "@astrojs/preact";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://neoomsi.com",
  trailingSlash: "always",
  output: "server",
  session: false,
  adapter: cloudflare({
    prerenderEnvironment: "node",
    imageService: "passthrough",
  }),
  integrations: [
    preact({ compat: false }),
    sitemap({
      filter: (page) =>
        !page.includes("/404") &&
        !page.includes("/docs/studio/") &&
        (!page.includes("/issues/") || page.endsWith("/issues/")),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

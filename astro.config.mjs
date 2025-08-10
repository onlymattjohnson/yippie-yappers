// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// TODO: set to your production URL before deploying
const SITE = "https://yippieyappers.com";

export default defineConfig({
  site: SITE,
  vite: {
    // Tailwind v4 via Vite plugin
    plugins: [tailwindcss()],
  },
  integrations: [
    // Generates sitemap-index.xml and sitemap-0.xml on build
    sitemap(),
  ],
  // Image optimization (Sharp) is enabled by default; no extra config needed now.
});

// Core Astro
import node from "@astrojs/node";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Emdash
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";

// Styling
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

// Main Config
import { defineConfig, fontProviders } from "astro/config";
// Docs in https://astro.build/config
export default defineConfig({
  site: "http://localhost",
  base: "/",
  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [
      mdx(), sitemap(), icon(), react(),
      emdash({
          database: sqlite({ url: "file:./data.db" }),
          storage: local({
              directory: "./uploads",
              baseUrl: "/_emdash/api/media/file",
          }),
      }),
  ],
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"],
    },
  },
  i18n: {
    locales: ["es", "en", "pt"],
    defaultLocale: "es",
  },
  fonts: [{
    provider: fontProviders.fontsource(),
    name: "Space Grotesk",
    cssVariable: "--font-main",
  }],
  experimental: {
    incrementalBuild: true,
    parallelPrerender: true,
    collectionStorage: "chunked"
  },
});
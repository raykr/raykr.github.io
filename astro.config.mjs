// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://raykr.github.io",
  devToolbar: { enabled: false },
  build: {
    inlineStylesheets: "always",
  },
  integrations: [sitemap({ filter: (url) => !new URL(url).pathname.startsWith("/preview/") })],
  vite: {
    plugins: [tailwindcss()],
  },
});

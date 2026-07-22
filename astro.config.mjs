import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://ritch-associates-public-record.vercel.app",
  output: "static",
  integrations: [sitemap()],
});

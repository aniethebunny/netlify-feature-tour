import { defineConfig } from "astro/config";
import preact from "@astrojs/preact";
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://projectcalma.netlify.app',
  integrations: [
    preact(),
    sitemap({
      canonicalURL: 'https://projectcalma.netlify.app'
    })
  ],
});

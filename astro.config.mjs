// @ts-check
import { defineConfig } from 'astro/config';

// PUBLIC_SITE_URL (for example https://pendahighschools.example) is optional.
// When set, it is used for canonical links, Open Graph URLs and the sitemap base.
const site = process.env.PUBLIC_SITE_URL || undefined;

export default defineConfig({
  site,
  server: { port: 3000, host: true },
  devToolbar: { enabled: false },
});

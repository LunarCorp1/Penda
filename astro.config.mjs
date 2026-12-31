// @ts-check
import { defineConfig } from 'astro/config';

// PUBLIC_SITE_URL sets the canonical origin for canonical links, Open Graph
// URLs, JSON-LD and the sitemap. It falls back to the production domain so a
// plain `npm run build` still produces canonical URLs.
const site = (process.env.PUBLIC_SITE_URL || 'https://penda.lunarcorp.site').replace(/\/+$/, '');

export default defineConfig({
  site,
  trailingSlash: 'always',
  server: { port: 3000, host: true },
  devToolbar: { enabled: false },
});

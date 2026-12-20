// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Static site; only the CMS login endpoints (src/pages/api) run as Vercel functions.
export default defineConfig({
  site: process.env.SITE_URL || 'https://lydiacastro.vercel.app',
  adapter: vercel(),
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});

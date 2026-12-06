// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { REDIRECTS } from './redirects.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://orangecountyhousecalls.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  redirects: REDIRECTS,
});

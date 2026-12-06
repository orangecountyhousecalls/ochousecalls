// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Redirects live only in public/_redirects (generated from redirects.mjs).
// They are intentionally not set here: `npx wrangler deploy` injects
// @astrojs/cloudflare and rebuilds, and the adapter would emit a second
// copy of every Astro redirect, which Cloudflare rejects as duplicates
// (error 100324).
export default defineConfig({
  site: 'https://orangecountyhousecalls.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});

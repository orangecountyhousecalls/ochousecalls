// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://orangecountyhousecalls.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  redirects: {
    // Legacy WordPress URLs preserved for SEO equity
    '/blog/staff/dr-sina-khaneki/': '/about/',
    '/10264-2/': '/',
    // Removed as not relevant to concierge primary care (Dec 2026)
    '/aliso-viejo-ca/personal-injury-auto-accident-care/': '/aliso-viejo-ca/auto-accident-injury-treatment/',
    '/aliso-viejo-ca/medical-clinic-near-me/': '/aliso-viejo-ca/primary-care/',
    '/blog/a-nurse-practitioner-as-a-primary-care-provider-cip7000/': '/blog/',
    '/blog/primary-care-health-services-from-a-nurse-practitioner-cip7000/': '/blog/',
    '/blog/going-to-a-walk-in-clinic-for-minor-illness-treatment-cip7000/': '/blog/',
    '/blog/walk-in-clinic-for-minor-injury-treatment-cip7000/': '/blog/',
    // Short city URLs -> canonical /<city>-ca/ house call landing pages
    '/aliso-viejo/': '/aliso-viejo-ca/',
    '/laguna-niguel/': '/laguna-niguel-ca/',
    '/laguna-hills/': '/laguna-hills-ca/',
    '/mission-viejo/': '/mission-viejo-ca/',
    '/rancho-mission-viejo/': '/rancho-mission-viejo-ca/',
    '/ladera-ranch/': '/ladera-ranch-ca/',
    '/laguna-beach/': '/laguna-beach-ca/',
    '/dana-point/': '/dana-point-ca/',
    '/coto-de-caza/': '/coto-de-caza-ca/',
    '/rancho-santa-margarita/': '/rancho-santa-margarita-ca/',
    '/lake-forest/': '/lake-forest-ca/',
    '/irvine/': '/irvine-ca/',
    '/newport-beach/': '/newport-beach-ca/',
    '/corona-del-mar/': '/corona-del-mar-ca/',
    '/san-clemente/': '/san-clemente-ca/',
    '/san-juan-capistrano/': '/san-juan-capistrano-ca/',
  },
});

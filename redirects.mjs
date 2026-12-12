// Single source of truth for redirects (slash form).
// scripts/generate-redirects.mjs writes public/_redirects with BOTH the
// trailing-slash and the no-slash form of every source. Do not also set
// these on astro.config `redirects`: wrangler deploy injects @astrojs/cloudflare
// and the adapter would emit a second copy, which Cloudflare rejects (100324).
export const REDIRECTS = {
  // Legacy WordPress URLs preserved for SEO equity
  '/blog/staff/dr-sina-khaneki/': '/about/',
  '/10264-2/': '/',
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

  // Removed as not relevant to a concierge primary care practice
  '/aliso-viejo-ca/medical-clinic-near-me/': '/aliso-viejo-ca/primary-care/',
  '/blog/a-nurse-practitioner-as-a-primary-care-provider-cip7000/': '/blog/',
  '/blog/primary-care-health-services-from-a-nurse-practitioner-cip7000/': '/blog/',
  '/blog/going-to-a-walk-in-clinic-for-minor-illness-treatment-cip7000/': '/blog/',
  '/blog/walk-in-clinic-for-minor-injury-treatment-cip7000/': '/blog/',

  // Second relevance pass: generic "medical clinic" / family-doctor / pediatric filler
  '/blog/minor-wound-treatment-from-a-medical-clinic-cip7000/': '/aliso-viejo-ca/cut-and-bruise-treatment/',
  '/blog/outpatient-services-from-a-medical-clinic-cip7000/': '/blog/',
  '/blog/preventative-medical-clinic-visits-cip7000/': '/aliso-viejo-ca/preventive-medicine/',
  '/blog/common-routine-medical-clinic-visits-cip7000/': '/aliso-viejo-ca/physical-exams/',
  '/blog/4-benefits-of-regular-visits-to-a-medical-clinic/': '/blog/',
  '/blog/most-common-family-doctor-primary-care-services-cip7000/': '/aliso-viejo-ca/primary-care/',
  '/blog/benefits-of-regular-visits-to-a-family-doctor-cip7000/': '/aliso-viejo-ca/primary-care/',
  '/blog/family-doctor-treatment-for-rashes-and-skin-growths-cip7000/': '/aliso-viejo-ca/skin-condition-treatment/',
  // Merged near-duplicates
  '/blog/what-to-expect-during-your-first-primary-care-visit/': '/blog/what-to-expect-during-a-primary-care-visit/',
  '/aliso-viejo-ca/common-visits/': '/aliso-viejo-ca/sick-visits/',
  '/aliso-viejo-ca/ingrown-nails/': '/aliso-viejo-ca/ingrown-toenail/',
  // Removed: functional medicine content
  '/blog/what-to-know-about-functional-medicine/': '/blog/',
  // Retitled posts (new slugs)
  '/blog/a-family-doctor-lists-common-minor-acute-injuries-cip7000/': '/blog/primary-care-physician-lists-common-minor-acute-injuries/',
  '/blog/family-doctor-treatment-for-a-fracture-cip7000/': '/blog/primary-care-physician-treatment-for-a-fracture/',
  '/blog/family-doctor-tips-for-flu-treatment-cip7000/': '/blog/primary-care-physician-tips-for-flu-treatment/',
  '/blog/high-blood-pressure-treatment-from-a-general-practitioner/': '/blog/high-blood-pressure-treatment-from-a-primary-care-physician/',
  '/blog/visit-a-primary-care-clinic-for-routine-screenings/': '/blog/visit-your-primary-care-physician-for-routine-screenings/',
};

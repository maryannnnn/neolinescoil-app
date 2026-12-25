import { normalizePublicPath } from '@/lib/cms'

const CASE_REDIRECTS: Record<string, string> = {
  '/accessories-and-auto-parts-for-jeeps/':
    '/case-studies/digital-services/analytics-services/case-study-jeep-part-online-store/',
  '/production-company-made-by-laser/':
    '/case-studies/digital-services/analytics-services/case-study-laser-made-custom-design-and-manufacturing-company/',
  '/production-of-decor-and-design-of-parts-for-home/':
    '/case-studies/digital-services/analytics-services/case-study-decor-trend-home-decor-e-commerce-store/',
  '/design-processing-and-installation-of-hinged-ventilated-facades/':
    '/case-studies/digital-services/analytics-services/case-study-grosstek-aluminum-composite-panels-manufacturer/',
  '/pneumatic-telescopic-mats/':
    '/case-studies/digital-services/analytics-services/case-study-pnevmomachta-online-store/',
  '/psychotherapist-in-complex-problems/':
    '/case-studies/digital-services/analytics-services/case-study-e-commerce-website-for-psychologist-services-psychologist-cabinet/',
  '/legal-services/':
    '/case-studies/digital-services/analytics-services/case-study-law-solution-legal-agency-website-development/',
  '/creative-agency-avenue-of-stars/':
    '/case-studies/digital-services/organic-seo/creative-agency-avenue-of-stars/',
  '/new-automation-tool-for-your/':
    '/case-studies/digital-services/web-design-and-development/new-automation-tool/',
  '/project/new-automation-tool-for-your/':
    '/case-studies/digital-services/web-design-and-development/new-automation-tool/',
  '/project/new-automation-tool-for-your-2/':
    '/case-studies/digital-services/web-design-and-development/new-automation-tool/',
  '/project/new-automation-tool-for-your-3/':
    '/case-studies/digital-services/web-design-and-development/new-automation-tool/',
  '/portfolio-2__trashed/wooden-interiors/':
    '/case-studies/digital-services/web-design-and-development/woodcraft-interiors-design-projects-in-natural-elegance/',
  '/topics/seo/case-study-dr-serge-tunitski-en/':
    '/case-studies/digital-services/analytics-services/case-study-dr-serge-tunitski/',
  '/ru/topics/seo/case-study-dr-serge-tunitski-ru/':
    '/ru/case-studies/digital-services/analytics-services/case-study-dr-serge-tunitski-ru/',
  '/he/topics/seo/case-study-dr-serge-tunitski-he/':
    '/he/case-studies/digital-services/analytics-services/case-study-dr-serge-tunitski-he/',
  '/topics/seo/case-study-megaruss-d-large-insurance-company/':
    '/case-studies/digital-services/analytics-services/case-study-megaruss-d-large-insurance-company/',
}

const PATH_REPLACEMENTS: Array<[string, string]> = [
  ['/media-ru/', '/media/'],
  ['/media-he/', '/media/'],
  ['/analytics-en-media/', '/research-and-analytics/'],
  ['/business-en/', '/business/'],
  ['/development-en/', '/development/'],
  ['/return-on-investment-en/', '/return-on-investment/'],
  ['/return-on-investment-ru/', '/return-on-investment/'],
  ['/return-on-investment-he/', '/return-on-investment/'],
  ['/he-digital-services/', '/digital-services/'],
  ['/ru-digital-services/', '/digital-services/'],
  ['/zakonchili-proekt-dlya-psixologa/', '/website-development-for-a-psychologists-company/'],
  ['/sommon-mistakes-to-avoid/', '/common-mistakes-to-avoid/'],
  ['/comparison-marketplac-ru/', '/comparison-marketplace-ru/'],
  ['/research-and-analytics/research-and-analytics/', '/research-and-analytics/'],
]

export function correctedMigratedPath(path: string) {
  let next = normalizePublicPath(path)
  for (const [from, to] of PATH_REPLACEMENTS) next = next.replaceAll(from, to)
  return next
}

export function migratedRedirect(path: string) {
  const normalized = normalizePublicPath(path)
  if (normalized.includes('/pricing-guide/')) {
    if (normalized.startsWith('/ru/')) return '/ru/company/contact-ru/'
    if (normalized.startsWith('/he/')) return '/he/company/contact-he/'
    return '/company/contact/'
  }
  if (CASE_REDIRECTS[normalized]) return CASE_REDIRECTS[normalized]
  if (normalized.includes('/category/')) return null
  const corrected = correctedMigratedPath(normalized)
  return corrected !== normalized ? corrected : null
}

export function hideFromSitemap(path: string) {
  const normalized = normalizePublicPath(path)
  if (normalized.includes('__trashed') || normalized.includes('/pricing-guide/')) return true
  return Boolean(CASE_REDIRECTS[normalized])
}

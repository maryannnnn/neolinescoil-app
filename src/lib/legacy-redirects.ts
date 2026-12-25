import { migratedRedirect } from '@/lib/migrated-urls'

function normalizePublicPath(input: string) {
  if (!input) return '/'
  let value = input.trim()
  if (!value.startsWith('/')) value = `/${value}`
  if (value.length > 1 && !value.endsWith('/')) value += '/'
  return value.replace(/\/{2,}/g, '/')
}

const REDIRECTS: Record<string, string> = {
  '/contact-us/': '/company/contact/',
  '/en/contact-us/': '/company/contact/',
  '/ru/company/about/': '/ru/company/ru-about/',
  '/ru/company/contact/': '/ru/company/contact-ru/',
  '/he/company/about/': '/he/company/he-about/',
  '/he/company/contact/': '/he/company/contact-he/',
  '/ru/category/media-ru/': '/ru/media/',
  '/category/media/analytics-en-media/': '/category/research-and-analytics/',
  '/category/analytics-en-media/': '/category/research-and-analytics/',
  '/category/media/experts/': '/category/articles-by-authors/',
  '/category/media/cases/': '/case-studies/',
  '/category/media/analytics-en-media/research-and-analytics/': '/category/research-and-analytics/',
  '/category/media/analytics-en-media/trends/': '/category/trends/',
  '/category/media/analytics-en-media/seo-and-marketing-reports/': '/category/seo-and-marketing-reports/',
  '/category/media/experts/articles-by-authors/': '/category/articles-by-authors/',
  '/category/media/experts/faq-en/': '/category/faq-en/',
  '/category/media/cases/customer-success-stories/': '/category/customer-success-stories/',
  '/category/media/cases/cases-from-the-world-trends-and-innovations/':
    '/category/cases-from-the-world-trends-and-innovations/',
  '/category/media/news/press-releases/': '/category/media/news/',
  '/category/media/news/company-news/': '/category/media/news/',
  '/category/media/news/technological-updates/': '/category/media/news/',
  '/portfolio-2__trashed/wooden-interiors/':
    '/case-studies/digital-services/web-design-and-development/woodcraft-interiors-design-projects-in-natural-elegance/',
  '/media/experts/articles-by-authors/what-doesnt-work-in-seo/':
    '/he/media/experts/articles-by-authors/what-doesnt-work-in-seo/',
}

export function legacyRedirect(path: string) {
  return REDIRECTS[normalizePublicPath(path)] || migratedRedirect(path)
}

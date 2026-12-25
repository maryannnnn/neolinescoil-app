import type { MetadataRoute } from 'next'

import { locales } from '@/i18n/config'
import { listAllContentPaths, listCategoryPaths } from '@/lib/cms'
import { hideFromSitemap } from '@/lib/migrated-urls'

function publicUrl(site: string, path: string) {
  const normalized = path === '/' ? '/' : path.replace(/\/+$/, '') || '/'
  return `${site}${normalized === '/' ? '/' : normalized}`
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://neolines.co.il'
  const seen = new Set<string>()
  const items: MetadataRoute.Sitemap = []

  const add = (path: string, updatedAt?: string | null) => {
    const url = publicUrl(site, path)
    if (seen.has(url)) return
    seen.add(url)
    items.push({
      url,
      lastModified: updatedAt ? new Date(updatedAt) : new Date(),
    })
  }

  for (const locale of locales) add(locale === 'en' ? '/' : `/${locale}`)
  add('/media')
  add('/ru/media')
  add('/he/media')
  add('/case-studies')
  add('/ru/case-studies')
  add('/he/case-studies')

  try {
    const paths = await listAllContentPaths()
    for (const entry of paths) {
      if (
        !entry.path ||
        entry.path === '/' ||
        entry.path === '/en/' ||
        entry.path === '/ru/' ||
        entry.path === '/he/' ||
        entry.path.includes('__trashed') ||
        hideFromSitemap(entry.path)
      ) {
        continue
      }
      add(entry.path, entry.updatedAt)
    }
    const categories = await listCategoryPaths()
    for (const entry of categories) add(entry.path)
  } catch {
    for (const locale of locales) {
      add(locale === 'en' ? '/privacy' : `/${locale}/privacy`)
      add(locale === 'en' ? '/accessibility' : `/${locale}/accessibility`)
    }
  }

  return items
}

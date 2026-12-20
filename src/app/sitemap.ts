import type { MetadataRoute } from 'next'

import { locales } from '@/i18n/config'
import { listAllContentPaths, listCategoryPaths } from '@/lib/cms'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://neolines.co.il'
  const items: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: locale === 'en' ? `${site}/` : `${site}/${locale}/`,
    lastModified: new Date(),
  }))

  try {
    const paths = await listAllContentPaths()
    for (const entry of paths) {
      if (!entry.path || entry.path === '/' || entry.path === '/en/' || entry.path === '/ru/' || entry.path === '/he/') {
        continue
      }
      items.push({
        url: `${site}${entry.path}`,
        lastModified: entry.updatedAt ? new Date(entry.updatedAt) : new Date(),
      })
    }
    const categories = await listCategoryPaths()
    for (const entry of categories) {
      items.push({ url: `${site}${entry.path}`, lastModified: new Date() })
    }
  } catch {
    items.push(
      ...locales.flatMap((locale) =>
        ['/privacy', '/accessibility'].map((path) => ({
          url: locale === 'en' ? `${site}${path}/` : `${site}/${locale}${path}/`,
          lastModified: new Date(),
        })),
      ),
    )
  }

  return items
}

import { cache } from 'react'
import type { Where } from 'payload'

import type { Locale } from '@/i18n/config'
import { getCMS, normalizePublicPath, type CmsCollection } from '@/lib/cms'

const COLLECTIONS: CmsCollection[] = ['articles', 'cases', 'services', 'pages']

export type ArchiveItem = {
  title: string
  path: string
  summary: string
  coverUrl?: string
}

type Listed = {
  title?: string | null
  path?: string | null
  excerpt?: string | null
  summary?: string | null
  coverUrl?: string | null
}

function safeDecode(value: string) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export function stripLocalePath(locale: Locale, path: string) {
  const normalized = normalizePublicPath(safeDecode(path))
  if (locale === 'en') return normalized
  const prefix = `/${locale}/`
  if (normalized.startsWith(prefix)) return normalizePublicPath(normalized.slice(prefix.length - 1))
  if (normalized === `/${locale}/`) return '/'
  return normalized
}

/** Menu category URLs and locale case/media hubs that are not their own documents. */
export function categoryStem(locale: Locale, path: string) {
  const local = stripLocalePath(locale, path)
  if (local.startsWith('/category/')) return normalizePublicPath(local.slice('/category'.length))
  if (local === '/case-studies/' || local === '/media/') return local
  return null
}

function slugVariants(raw: string) {
  const decoded = safeDecode(raw)
  const encoded = encodeURIComponent(decoded).toLowerCase()
  return Array.from(new Set([raw, decoded, encoded, raw.toLowerCase()].filter(Boolean)))
}

function needlesFor(stem: string) {
  const clean = stem.replace(/\/$/, '')
  const aliased = clean
    .replace(/^\/media-ru(?=\/|$)/, '/media')
    .replace(/^\/media-he(?=\/|$)/, '/media')
    .replace(/\/faq-(en|ru|he)$/, '/faq')
    .replace(/\/novosti$/, '/news')
  const needles = aliased === clean ? [clean] : [clean, aliased]
  const last = clean.split('/').filter(Boolean).pop() || ''
  const bare = last.normalize('NFKD').replace(/[\u0591-\u05C7]/g, '')
  if (bare.includes('חד') || /%d7%97/i.test(last)) needles.push('/media/news')
  return needles
}

function underPrefix(locale: Locale, docPath: string, needles: string[]) {
  const local = stripLocalePath(locale, docPath).replace(/\/$/, '')
  return needles.some((needle) => {
    const clean = needle.replace(/\/$/, '')
    return local === clean || local.startsWith(`${clean}/`)
  })
}

function plain(value?: string | null) {
  return (value || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim()
}

function toItem(locale: Locale, doc: Listed, exclude: string): ArchiveItem | null {
  const path = typeof doc.path === 'string' ? normalizePublicPath(doc.path) : ''
  if (!path || path === exclude) return null
  const title = (doc.title || '').trim()
  if (!title) return null
  return {
    title,
    path,
    summary: plain(doc.excerpt || doc.summary).slice(0, 180),
    coverUrl: doc.coverUrl || undefined,
  }
}

async function findListed(locale: Locale, where: Where) {
  const payload = await getCMS()
  const docs: Listed[] = []
  for (const collection of COLLECTIONS) {
    const result = await payload.find({
      collection,
      where,
      limit: 300,
      depth: 0,
      sort: 'title',
    })
    docs.push(...(result.docs as Listed[]))
  }
  return docs
}

function uniqueItems(locale: Locale, docs: Listed[], exclude: string) {
  const seen = new Set<string>()
  const items: ArchiveItem[] = []
  for (const doc of docs) {
    const item = toItem(locale, doc, exclude)
    if (!item || seen.has(item.path)) continue
    seen.add(item.path)
    items.push(item)
  }
  items.sort((a, b) => a.title.localeCompare(b.title, locale))
  return items
}

async function listByPrefixes(locale: Locale, needles: string[], exclude: string) {
  const docs = await findListed(locale, {
    and: [
      { locale: { equals: locale } },
      { or: needles.map((needle) => ({ path: { contains: needle.replace(/\/$/, '') } })) },
    ],
  })
  return uniqueItems(
    locale,
    docs.filter((doc) => typeof doc.path === 'string' && underPrefix(locale, doc.path, needles)),
    exclude,
  )
}

async function listBySlug(locale: Locale, slug: string, exclude: string) {
  const payload = await getCMS()
  const categories = await payload.find({
    collection: 'categories',
    where: { slug: { in: slugVariants(slug) } },
    limit: 20,
    depth: 0,
  })
  const ids = categories.docs.map((doc) => doc.id)
  if (!ids.length) return []
  const docs = await findListed(locale, {
    and: [{ locale: { equals: locale } }, { categories: { in: ids } }],
  })
  return uniqueItems(locale, docs, exclude)
}

export const listUnder = cache(async (locale: Locale, parentPath: string) => {
  const stem = stripLocalePath(locale, parentPath).replace(/\/$/, '')
  if (!stem || stem === '') return []
  return listByPrefixes(locale, [stem], normalizePublicPath(parentPath))
})

export const loadArchive = cache(async (locale: Locale, stem: string) => {
  const normalized = normalizePublicPath(stem)
  const needles = needlesFor(normalized)
  const byPath = await listByPrefixes(locale, needles, normalized)
  const last = normalized.split('/').filter(Boolean).pop() || ''
  const items = byPath.length ? byPath : await listBySlug(locale, safeDecode(last), normalized)
  const payload = await getCMS()
  const categories = await payload.find({
    collection: 'categories',
    where: { slug: { in: slugVariants(last) } },
    limit: 5,
    depth: 0,
  })
  const named = categories.docs.find((doc) => typeof doc.name === 'string' && doc.name.trim())
  const title = (named?.name as string | undefined) || safeDecode(last).replace(/[-_]+/g, ' ')
  return { title, items }
})

export function archiveKicker(locale: Locale, stem: string) {
  const labels = stem.includes('case-studies')
    ? { en: 'Case Studies', ru: 'Кейсы', he: 'סיפורי הצלחה' }
    : { en: 'Media', ru: 'Медиа', he: 'מדיה' }
  return labels[locale]
}

export function sectionLabel(locale: Locale) {
  return { en: 'In this section', ru: 'В этом разделе', he: 'במדור הזה' }[locale]
}

export const ARCHIVE_PAGE_SIZE = 18

export function pageOf<T>(items: T[], page: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / ARCHIVE_PAGE_SIZE) || 1)
  const current = Math.min(Math.max(Number.isFinite(page) ? page : 1, 1), totalPages)
  const start = (current - 1) * ARCHIVE_PAGE_SIZE
  return {
    items: items.slice(start, start + ARCHIVE_PAGE_SIZE),
    current,
    totalPages,
    total: items.length,
  }
}

export function isCardListing(path: string) {
  const local = path.replace(/^\/(ru|he)(?=\/)/, '') || '/'
  return local === '/case-studies/' || local === '/media/' || local.includes('/category/')
}

export function emptyArchiveLabel(locale: Locale) {
  return {
    en: 'No published pages in this section yet.',
    ru: 'В этом разделе пока нет опубликованных страниц.',
    he: 'אין עדיין עמודים שפורסמו במדור הזה.',
  }[locale]
}

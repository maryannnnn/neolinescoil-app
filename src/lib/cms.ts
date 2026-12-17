import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'

import type { Locale } from '@/i18n/config'

export const getCMS = cache(async () => getPayload({ config }))

export type CmsCollection = 'pages' | 'services' | 'cases' | 'articles'

const CONTENT_COLLECTIONS: CmsCollection[] = ['services', 'pages', 'cases', 'articles']

export function normalizePublicPath(input: string) {
  if (!input) return '/'
  let value = input.trim()
  if (!value.startsWith('/')) value = `/${value}`
  if (value.length > 1 && !value.endsWith('/')) value += '/'
  return value.replace(/\/{2,}/g, '/')
}

export function requestPath(locale: Locale, slug?: string[]) {
  if (!slug?.length) return locale === 'en' ? '/' : `/${locale}/`
  const rest = slug.join('/')
  return locale === 'en' ? normalizePublicPath(`/${rest}`) : normalizePublicPath(`/${locale}/${rest}`)
}

export async function findRedirect(path: string) {
  const payload = await getCMS()
  const target = normalizePublicPath(path)
  const result = await payload.find({
    collection: 'redirects',
    where: { from: { equals: target } },
    limit: 1,
    depth: 0,
  })
  const to = result.docs[0]?.to
  return typeof to === 'string' && to ? normalizePublicPath(to) : null
}

export async function findByWpId(collection: CmsCollection | 'categories' | 'media' | 'navigation-menus' | 'redirects', wpId: number) {
  const payload = await getCMS()
  const result = await payload.find({
    collection,
    where: { wpId: { equals: wpId } },
    limit: 1,
    depth: 1,
  })
  return result.docs[0] || null
}

export async function findContentByPath(locale: Locale, path: string) {
  const payload = await getCMS()
  const variants = Array.from(
    new Set([
      path,
      normalizePublicPath(path),
      path.replace(/\/$/, ''),
      locale === 'en' ? path.replace(/^\/en\//, '/') : path,
    ]),
  )

  for (const collection of CONTENT_COLLECTIONS) {
    const result = await payload.find({
      collection,
      where: {
        and: [{ locale: { equals: locale } }, { path: { in: variants } }],
      },
      limit: 1,
      depth: 2,
    })
    if (result.docs[0]) return { collection, doc: result.docs[0] }
  }
  return null
}

export async function findFrontPage(locale: Locale) {
  const payload = await getCMS()
  const result = await payload.find({
    collection: 'pages',
    where: {
      and: [{ locale: { equals: locale } }, { isFront: { equals: true } }],
    },
    limit: 1,
    depth: 2,
  })
  return result.docs[0] || null
}

export async function findNavigation(locale: Locale) {
  const payload = await getCMS()
  const result = await payload.find({
    collection: 'navigation-menus',
    where: { locale: { equals: locale } },
    limit: 1,
    depth: 0,
  })
  return result.docs[0] || null
}

export async function listCaseStudies(locale: Locale, limit = 9) {
  const payload = await getCMS()
  const result = await payload.find({
    collection: 'articles',
    where: {
      and: [{ locale: { equals: locale } }, { path: { contains: '/case-studies/' } }],
    },
    sort: '-publishedAt',
    limit: 60,
    depth: 0,
  })
  return result.docs
    .filter((doc) => {
      const path = String(doc.path || '')
      const title = String(doc.title || '')
      if (path.includes('__trashed')) return false
      if (/new-automation-tool-for-your/i.test(path) || /new automation tool for your/i.test(title)) return false
      if (/avenue-of-stars-6324/i.test(path)) return false
      if (/he-digital-services\/organic-seo\/creative-agency-avenue-of-stars/i.test(path)) return false
      if (!doc.coverUrl) return false
      return true
    })
    .slice(0, limit)
}

export async function listPublished(collection: CmsCollection, locale: Locale, limit = 50) {
  const payload = await getCMS()
  const result = await payload.find({
    collection,
    where: { locale: { equals: locale } },
    sort: '-publishedAt',
    limit,
    depth: 1,
  })
  return result.docs
}

export async function listAllContentPaths() {
  const payload = await getCMS()
  const paths: { path: string; updatedAt?: string | null }[] = []
  for (const collection of CONTENT_COLLECTIONS) {
    const result = await payload.find({
      collection,
      limit: 1000,
      depth: 0,
      select: { path: true, updatedAt: true },
    })
    for (const doc of result.docs) {
      if (typeof doc.path === 'string') paths.push({ path: doc.path, updatedAt: doc.updatedAt })
    }
  }
  return paths
}

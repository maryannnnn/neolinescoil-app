import { cache } from 'react'

import type { Locale } from '@/i18n/config'
import type { ArchiveItem } from '@/lib/archive-view'
import { assignUniqueCategoryImages, categoryImageFor } from '@/lib/category-images'
import { categoryHref, isUtilityCategory, readCategories } from '@/lib/category-public'
import { getCMS, normalizePublicPath } from '@/lib/cms'

export type CatalogCategory = {
  id: number
  slug: string
  name: string
  parentId: number | null
  summary: string
  description: string
  longTitle: string
  imageUrl: string
  metaTitle: string
  metaDescription: string
  count: number
  children: CatalogCategory[]
}

export type ArticleFilters = {
  category?: string
  sub?: string
  tag?: string
  type?: string
  page: number
}

type CategoryDoc = {
  id: number
  locale?: string | null
  name?: string | null
  slug?: string | null
  kind?: string | null
  parent?: number | { id?: number } | null
  summary?: string | null
  description?: string | null
  longTitle?: string | null
  imageUrl?: string | null
  metaTitle?: string | null
  metaDescription?: string | null
}

type ArticleDoc = {
  title?: string | null
  path?: string | null
  summary?: string | null
  coverUrl?: string | null
  publishedAt?: string | null
  publicationType?: string | null
  categories?: unknown
  tags?: unknown
}

function parentId(value: CategoryDoc['parent']) {
  if (typeof value === 'number') return value
  if (value && typeof value === 'object' && typeof value.id === 'number') return value.id
  return null
}

function plain(value?: string | null) {
  return (value || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim()
}

function fitsLocale(locale: Locale, title: string, path: string) {
  if (locale === 'en' && /^\/(ru|he)\//.test(path)) return false
  if (locale === 'ru' && /^\/he\//.test(path)) return false
  if (locale === 'he' && /^\/ru\//.test(path)) return false
  const hebrew = (title.match(/[\u0590-\u05FF]/g) || []).length
  const cyrillic = (title.match(/[А-Яа-яЁё]/g) || []).length
  const letters = (title.match(/\p{L}/gu) || []).length || 1
  if ((locale === 'en' || locale === 'ru') && hebrew / letters > 0.35) return false
  if (locale === 'en' && cyrillic / letters > 0.35) return false
  if (locale === 'he' && hebrew === 0 && cyrillic / letters > 0.5) return false
  return true
}

function readTags(value: unknown) {
  if (!Array.isArray(value)) return []
  const tags: { slug: string; name: string }[] = []
  for (const item of value) {
    if (!item || typeof item !== 'object') continue
    const record = item as { slug?: unknown; name?: unknown }
    const slug = typeof record.slug === 'string' ? record.slug.trim() : ''
    const name = typeof record.name === 'string' ? record.name.trim() : ''
    if (slug && name) tags.push({ slug, name })
  }
  return tags
}

export const listPublishedArticles = cache(async (locale: Locale) => {
  const payload = await getCMS()
  const result = await payload.find({
    collection: 'articles',
    where: { locale: { equals: locale } },
    limit: 200,
    depth: 1,
    sort: '-publishedAt',
  })
  const items: ArchiveItem[] = []
  for (const doc of result.docs as ArticleDoc[]) {
    const path = typeof doc.path === 'string' ? normalizePublicPath(doc.path) : ''
    const title = (doc.title || '').trim()
    if (!path || !title || path.includes('/case-studies/') || path.includes('__trashed')) continue
    if (!fitsLocale(locale, title, path)) continue
    items.push({
      title,
      path,
      summary: plain(doc.summary).slice(0, 220),
      coverUrl: doc.coverUrl || undefined,
      categories: readCategories(doc.categories),
      tags: readTags(doc.tags),
      publicationType: doc.publicationType || undefined,
      publishedAt: doc.publishedAt || undefined,
    })
  }
  return items
})

const listArticleCategories = cache(async () => {
  const payload = await getCMS()
  const result = await payload.find({
    collection: 'categories',
    where: { kind: { equals: 'article' } },
    limit: 1200,
    depth: 0,
  })
  return (result.docs as CategoryDoc[]).filter((doc) => doc.slug && doc.name && !isUtilityCategory(doc.slug))
})

function decodeSlug(value: string) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

function sameSlug(left: string, right: string) {
  return left === right || decodeSlug(left) === decodeSlug(right)
}

function categorySlugs(item: ArchiveItem) {
  return new Set((item.categories || []).map((category) => category.slug))
}

export const visibleArticleCategories = cache(async (locale: Locale) => {
  const [articles, categories] = await Promise.all([listPublishedArticles(locale), listArticleCategories()])
  const direct = new Map<number, number>()
  const bySlug = new Map(categories.map((category) => [category.slug as string, category]))
  for (const article of articles) {
    for (const slug of categorySlugs(article)) {
      const category = bySlug.get(slug)
      if (!category) continue
      direct.set(category.id, (direct.get(category.id) || 0) + 1)
    }
  }
  const childrenOf = new Map<number, CategoryDoc[]>()
  for (const category of categories) {
    const parent = parentId(category.parent)
    if (!parent) continue
    const list = childrenOf.get(parent) || []
    list.push(category)
    childrenOf.set(parent, list)
  }
  const toPublic = (category: CategoryDoc, count: number, children: CatalogCategory[]): CatalogCategory => ({
    id: category.id,
    slug: category.slug as string,
    name: category.name as string,
    parentId: parentId(category.parent),
    summary: plain(category.summary),
    description: plain(category.description),
    longTitle: plain(category.longTitle),
    imageUrl: category.imageUrl || '',
    metaTitle: plain(category.metaTitle),
    metaDescription: plain(category.metaDescription),
    count,
    children,
  })
  const visible: CatalogCategory[] = []
  for (const category of categories) {
    if (parentId(category.parent)) continue
    const children = (childrenOf.get(category.id) || [])
      .map((child) => {
        const count = direct.get(child.id) || 0
        return count ? toPublic(child, count, []) : null
      })
      .filter((child): child is CatalogCategory => Boolean(child))
    const own = direct.get(category.id) || 0
    const count = own + children.reduce((sum, child) => sum + child.count, 0)
    if (!count) continue
    visible.push({
      ...toPublic(category, count, children),
      imageUrl: categoryImageFor(category.slug as string, category.name as string, category.imageUrl || ''),
    })
  }
  visible.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, locale))
  return assignUniqueCategoryImages(visible)
})

export const findArticleCategory = cache(async (locale: Locale, slug: string) => {
  const decoded = (() => {
    try {
      return decodeURIComponent(slug)
    } catch {
      return slug
    }
  })()
  const categories = await listArticleCategories()
  const matches = categories.filter((item) => sameSlug(item.slug || '', slug) || sameSlug(item.slug || '', decoded))
  if (!matches.length) return null
  const articles = await listPublishedArticles(locale)
  const ranked = matches.map((item) => {
    const children = categories.filter((child) => parentId(child.parent) === item.id)
    const slugs = new Set([item.slug as string, ...children.map((child) => child.slug as string)])
    const posts = articles.filter((article) => (article.categories || []).some((entry) => [...slugs].some((value) => sameSlug(entry.slug, value))))
    return { item, children, posts }
  })
  ranked.sort((left, right) => {
    const localeScore = Number(right.item.locale === locale) - Number(left.item.locale === locale)
    if (localeScore) return localeScore
    return right.posts.length - left.posts.length
  })
  const chosen = ranked.find((entry) => entry.posts.length) || ranked[0]
  const category = chosen.item
  const children = chosen.children
  const posts = chosen.posts
  const visibleChildren: CatalogCategory[] = []
  for (const child of children) {
    const count = articles.filter((article) => (article.categories || []).some((item) => item.slug === child.slug)).length
    if (!count || !child.slug || !child.name) continue
    visibleChildren.push({
      id: child.id,
      slug: child.slug,
      name: child.name,
      parentId: category.id,
      summary: plain(child.summary),
      description: plain(child.description),
      longTitle: plain(child.longTitle),
      imageUrl: categoryImageFor(child.slug, child.name, child.imageUrl || ''),
      metaTitle: plain(child.metaTitle),
      metaDescription: plain(child.metaDescription),
      count,
      children: [],
    })
  }
  const parent = parentId(category.parent)
    ? categories.find((item) => item.id === parentId(category.parent))
    : null
  return {
    category: {
      id: category.id,
      slug: category.slug as string,
      name: category.name as string,
      parentId: parentId(category.parent),
      summary: plain(category.summary),
      description: plain(category.description),
      longTitle: plain(category.longTitle),
      imageUrl: categoryImageFor(category.slug as string, category.name as string, category.imageUrl || ''),
      metaTitle: plain(category.metaTitle),
      metaDescription: plain(category.metaDescription),
      count: posts.length,
      children: visibleChildren,
    } satisfies CatalogCategory,
    parent: parent?.slug && parent.name ? { slug: parent.slug, name: parent.name, href: `/${locale}/category/${parent.slug}` } : null,
    posts,
  }
})

export function filterArticles(items: ArchiveItem[], categories: CatalogCategory[], filters: ArticleFilters) {
  const parent = categories.find((category) => filters.category && sameSlug(category.slug, filters.category))
  const childSlugs = parent ? [parent.slug, ...parent.children.map((child) => child.slug)] : []
  return items.filter((item) => {
    const slugs = [...categorySlugs(item)]
    if (filters.sub && !slugs.some((slug) => sameSlug(slug, filters.sub || ''))) return false
    if (!filters.sub && filters.category && !childSlugs.some((slug) => slugs.some((itemSlug) => sameSlug(itemSlug, slug)))) return false
    if (filters.tag && !(item.tags || []).some((tag) => sameSlug(tag.slug, filters.tag || ''))) return false
    if (filters.type && item.publicationType !== filters.type) return false
    return true
  })
}

export function catalogHref(path: string, filters: ArticleFilters, page = filters.page) {
  const params = new URLSearchParams()
  if (filters.category) params.set('category', decodeSlug(filters.category))
  if (filters.sub) params.set('sub', decodeSlug(filters.sub))
  if (filters.tag) params.set('tag', decodeSlug(filters.tag))
  if (filters.type) params.set('type', filters.type)
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  return query ? `${path}?${query}` : path
}

export function isMediaCatalog(path: string) {
  const local = path.replace(/^\/(ru|he)(?=\/)/, '') || '/'
  return local === '/media/' || local === '/media-ru/' || local === '/media-he/'
}

export const listVisibleArticleCategoryPaths = cache(async () => {
  const paths: { path: string }[] = []
  for (const locale of ['en', 'ru', 'he'] as Locale[]) {
    const categories = await visibleArticleCategories(locale)
    for (const category of categories) {
      paths.push({ path: categoryHref(locale, category.slug) })
      for (const child of category.children) paths.push({ path: categoryHref(locale, child.slug) })
    }
  }
  return paths
})

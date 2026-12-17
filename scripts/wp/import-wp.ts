process.env.PAYLOAD_DB_PUSH = 'false'

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'

import config from '../../src/payload.config'
import { iterateInsertRows } from './parse-mysql-inserts.mjs'
import { NAVIGATION } from '../../src/config/navigation'
import { yoastPlain } from '../../src/lib/sanitize-html'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const dumpPath =
  process.env.WP_SQL_DUMP ||
  'C:\\Отец\\Backup\\neolines.co.il\\SQL\\01.12.2026\\neolinesco_YebaPqZpU83sTa.sql'
const permalinksPath = path.resolve(dirname, '../../.wp-source/inventory/permalinks.json')
const reportPath = path.resolve(dirname, '../../.wp-source/inventory/import-report.json')

const FRONT: Record<number, 'en' | 'ru' | 'he'> = {
  5466: 'en',
  5468: 'ru',
  5470: 'he',
}

const POST_COLS = [
  'ID',
  'post_author',
  'post_date',
  'post_date_gmt',
  'post_content',
  'post_title',
  'post_excerpt',
  'post_status',
  'comment_status',
  'ping_status',
  'post_password',
  'post_name',
  'to_ping',
  'pinged',
  'post_modified',
  'post_modified_gmt',
  'post_content_filtered',
  'post_parent',
  'guid',
  'menu_order',
  'post_type',
  'post_mime_type',
  'comment_count',
]

const META_KEYS = new Set([
  '_yoast_wpseo_title',
  '_yoast_wpseo_metadesc',
  '_yoast_wpseo_canonical',
  '_thumbnail_id',
  '_wp_attachment_image_alt',
])

function rowObject(cols: string[], row: unknown[]) {
  const obj: Record<string, unknown> = {}
  cols.forEach((name, i) => {
    obj[name] = row[i]
  })
  return obj
}

function publicPath(locale: string, uri: string, isFront: boolean) {
  if (isFront) return locale === 'en' ? '/' : `/${locale}/`
  const clean = uri.replace(/^\/+|\/+$/g, '')
  if (!clean) return locale === 'en' ? `/${locale}-page/` : `/${locale}/page/`
  if (locale === 'en') return `/${clean}/`
  if (clean.startsWith(`${locale}/`)) return `/${clean}/`
  return `/${locale}/${clean}/`
}

function classify(type: string, uri: string) {
  const u = uri.toLowerCase()
  if (type === 'post') return 'articles' as const
  if (type === 'portfolio' || type === 'portfolio_item') return 'cases' as const
  if (u.includes('services/')) return 'services' as const
  if (type === 'page') return 'pages' as const
  return null
}

function rewriteHtml(html: string) {
  return (html || '')
    .replace(/https?:\/\/(?:www\.)?neolines\.co\.il\/wp-content\/uploads\//gi, '/media/wp/')
    .replace(/\/wp-content\/uploads\//gi, '/media/wp/')
    .replace(/\[contact-form-7[^\]]*\]/gi, '')
}

console.log('Loading WordPress dump...')
const sql = fs.readFileSync(dumpPath, 'utf8')
const permalinks = JSON.parse(fs.readFileSync(permalinksPath, 'utf8')) as Record<string, string>

const posts: Record<string, unknown>[] = []
for (const row of iterateInsertRows(sql, 'wp_posts')) {
  posts.push(rowObject(POST_COLS, row))
}

const terms = new Map<number, { id: number; name: string; slug: string }>()
for (const row of iterateInsertRows(sql, 'wp_terms')) {
  terms.set(Number(row[0]), { id: Number(row[0]), name: String(row[1]), slug: String(row[2]) })
}
const taxonomies = new Map<number, { termId: number; taxonomy: string; parent: number }>()
for (const row of iterateInsertRows(sql, 'wp_term_taxonomy')) {
  taxonomies.set(Number(row[0]), { termId: Number(row[1]), taxonomy: String(row[2]), parent: Number(row[4]) })
}
const postLang = new Map<number, string>()
const postCats = new Map<number, number[]>()
for (const row of iterateInsertRows(sql, 'wp_term_relationships')) {
  const objectId = Number(row[0])
  const tax = taxonomies.get(Number(row[1]))
  if (!tax) continue
  const term = terms.get(tax.termId)
  if (!term) continue
  if (tax.taxonomy === 'language') postLang.set(objectId, term.slug)
  if (['category', 'portfolio-category', 'portfolio_category', 'em_portfolio_cat'].includes(tax.taxonomy)) {
    if (!postCats.has(objectId)) postCats.set(objectId, [])
    postCats.get(objectId)!.push(term.id)
  }
}

const meta = new Map<number, Record<string, string>>()
for (const row of iterateInsertRows(sql, 'wp_postmeta')) {
  const key = String(row[2])
  if (!META_KEYS.has(key)) continue
  const postId = Number(row[1])
  if (!meta.has(postId)) meta.set(postId, {})
  meta.get(postId)![key] = String(row[3] ?? '')
}

console.log('Connecting Payload...')
const payload = await getPayload({ config })
console.log('Payload connected')
const usedPaths = new Set<string>()
const idMap: Record<string, Map<number, number>> = {
  pages: new Map(),
  services: new Map(),
  cases: new Map(),
  articles: new Map(),
  categories: new Map(),
}

async function loadExisting(collection: 'pages' | 'services' | 'cases' | 'articles' | 'categories') {
  const result = await payload.find({
    collection,
    limit: 1000,
    pagination: false,
    depth: 0,
  })
  for (const doc of result.docs) {
    const wpId = Number(doc.wpId)
    if (wpId) idMap[collection].set(wpId, Number(doc.id))
  }
  console.log('existing', collection, idMap[collection].size)
}

await loadExisting('categories')
await loadExisting('pages')
await loadExisting('services')
await loadExisting('cases')
await loadExisting('articles')

const taxByTermId = new Map<number, { termId: number; taxonomy: string; parent: number }>()
for (const tax of taxonomies.values()) {
  if (['category', 'portfolio-category', 'portfolio_category', 'em_portfolio_cat'].includes(tax.taxonomy)) {
    taxByTermId.set(tax.termId, tax)
  }
}

const report = {
  created: { pages: 0, services: 0, cases: 0, articles: 0, categories: 0, navigation: 0, redirects: 0 },
  updated: { pages: 0, services: 0, cases: 0, articles: 0 },
  skipped: 0,
  byLocale: { en: 0, ru: 0, he: 0 } as Record<string, number>,
}

async function upsert(collection: 'pages' | 'services' | 'cases' | 'articles', wpId: number, data: Record<string, unknown>) {
  const existingId = idMap[collection].get(wpId)
  if (existingId) {
    await payload.update({ collection, id: existingId, data })
    report.updated[collection] += 1
    return
  }
  const doc = await payload.create({ collection, data })
  report.created[collection] += 1
  idMap[collection].set(wpId, Number(doc.id))
  if ((report.created[collection] + report.updated[collection]) % 10 === 0) {
    console.log('progress', collection, report.created[collection], 'created', report.updated[collection], 'updated')
  }
}

for (const term of terms.values()) {
  const tax = taxByTermId.get(term.id)
  if (!tax) continue
  if (idMap.categories.has(term.id)) continue
  const kind = tax.taxonomy.includes('portfolio') ? 'project' : 'article'
  const doc = await payload.create({
    collection: 'categories',
    data: {
      wpId: term.id,
      locale: 'en',
      name: term.name,
      slug: term.slug,
      kind,
    },
  })
  idMap.categories.set(term.id, Number(doc.id))
  report.created.categories += 1
}
console.log('categories ready', idMap.categories.size)

const pendingParents: Array<{ collection: 'pages' | 'services'; wpId: number; parentWp: number }> = []

for (const post of posts) {
  if (post.post_status !== 'publish') continue
  const wpId = Number(post.ID)
  const locale = (FRONT[wpId] || postLang.get(wpId) || 'en') as 'en' | 'ru' | 'he'
  const uri = permalinks[String(wpId)] || String(post.post_name || '')
  const collection = classify(String(post.post_type), uri)
  if (!collection) {
    report.skipped += 1
    continue
  }
  const isFront = Boolean(FRONT[wpId])
  let pathValue = publicPath(locale, uri, isFront)
  if (usedPaths.has(pathValue)) pathValue = pathValue.replace(/\/$/, `-${wpId}/`)
  usedPaths.add(pathValue)
  const m = meta.get(wpId) || {}
  const html = rewriteHtml(String(post.post_content || ''))
  const title = String(post.post_title || '')
  const data: Record<string, unknown> = {
    wpId,
    locale,
    path: pathValue,
    slug: String(post.post_name || `item-${wpId}`),
    title,
    publishedAt: post.post_date,
    bodyHtml: html,
    seo: {
      metaTitle: yoastPlain(m._yoast_wpseo_title || title),
      metaDescription: yoastPlain(m._yoast_wpseo_metadesc || String(post.post_excerpt || '')),
      h1: title,
      canonical: m._yoast_wpseo_canonical || pathValue,
    },
  }
  if (collection === 'pages') {
    data.excerpt = post.post_excerpt
    data.isFront = isFront
  }
  if (collection === 'services' || collection === 'articles' || collection === 'cases') {
    data.summary = post.post_excerpt || html.replace(/<[^>]+>/g, ' ').trim().slice(0, 240)
  }
  const catIds = (postCats.get(wpId) || []).map((id) => idMap.categories.get(id)).filter(Boolean)
  if (catIds.length) data.categories = catIds
  if (idMap[collection].has(wpId)) {
    report.updated[collection] += 1
    continue
  }
  try {
    await upsert(collection, wpId, data)
    report.byLocale[locale] = (report.byLocale[locale] || 0) + 1
    console.log('created', collection, wpId, pathValue)
  } catch (error) {
    report.skipped += 1
    console.error('SKIP', collection, wpId, error instanceof Error ? error.message : error)
  }
  const parentWp = Number(post.post_parent) || 0
  if (parentWp && (collection === 'pages' || collection === 'services')) {
    pendingParents.push({ collection, wpId, parentWp })
  }
}

for (const item of pendingParents) {
  const parentId = idMap[item.collection].get(item.parentWp)
  const id = idMap[item.collection].get(item.wpId)
  if (!parentId || !id) continue
  await payload.update({
    collection: item.collection,
    id,
    data: { parent: parentId },
  })
}

for (const locale of ['en', 'ru', 'he'] as const) {
  const items = NAVIGATION[locale]
  const existing = await payload.find({
    collection: 'navigation-menus',
    where: { locale: { equals: locale } },
    limit: 1,
  })
  const data = {
    locale,
    title: `Primary ${locale.toUpperCase()}`,
    items: items.map((item) => ({
      navId: item.id,
      label: item.label,
      href: item.href,
      columns: item.columns?.map((col) => ({
        heading: { label: col.heading.label, href: col.heading.href },
        items: col.items.map((entry) => ({ label: entry.label, href: entry.href })),
      })),
      groups: item.groups?.map((group) => ({
        heading: group.heading,
        items: group.items.map((entry) => ({ label: entry.label, href: entry.href })),
      })),
    })),
  }
  if (existing.docs[0]) {
    await payload.update({ collection: 'navigation-menus', id: existing.docs[0].id, data })
  } else {
    await payload.create({ collection: 'navigation-menus', data })
    report.created.navigation += 1
  }
}

const redirects = [
  { from: '/ru/neolines-main-russian-page', to: '/ru', permanent: true },
  { from: '/he/neolines-main-hebru-page', to: '/he', permanent: true },
  { from: '/ru/main-russian', to: '/ru', permanent: true },
  { from: '/he/main-hebru', to: '/he', permanent: true },
  { from: '/privacy', to: '/privacy_policy', permanent: true },
  { from: '/ru/privacy', to: '/ru/privacy_policy_ru', permanent: true },
  { from: '/he/privacy', to: '/he/privacy_policy_he', permanent: true },
  { from: '/accessibility', to: '/website-accessibility', permanent: true },
  { from: '/ru/accessibility', to: '/ru/website-accessibility_ru', permanent: true },
  { from: '/he/accessibility', to: '/he/website-accessibility_he', permanent: true },
]
for (const row of redirects) {
  const existing = await payload.find({
    collection: 'redirects',
    where: { from: { equals: row.from } },
    limit: 1,
  })
  if (existing.docs[0]) continue
  await payload.create({ collection: 'redirects', data: row })
  report.created.redirects += 1
}

await payload.updateGlobal({
  slug: 'site-settings',
  data: {
    siteName: 'Neolines',
    phonePrimary: '053-897-48-02',
    phoneSecondary: '051-597-48-02',
    whatsapp: '972538974802',
    telegram: 'neolines_digital',
  },
})

fs.writeFileSync(reportPath, JSON.stringify(report, null, 2))
console.log(JSON.stringify(report, null, 2))
process.exit(0)

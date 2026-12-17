process.env.PAYLOAD_DB_PUSH = 'false'

import fs from 'fs'
import { getPayload } from 'payload'

import { NAVIGATION } from '../../src/config/navigation'
import config from '../../src/payload.config'
import { iterateInsertRows } from './parse-mysql-inserts.mjs'

const dumpPath =
  process.env.WP_SQL_DUMP ||
  'C:\\Отец\\Backup\\neolines.co.il\\SQL\\01.12.2026\\neolinesco_YebaPqZpU83sTa.sql'

function plain(value: string) {
  return value.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim()
}

function rewriteHtml(html: string) {
  return html
    .replace(/https?:\/\/(?:www\.)?neolines\.co\.il\/wp-content\/uploads\//gi, '/media/wp/')
    .replace(/\/wp-content\/uploads\//gi, '/media/wp/')
}

const sql = fs.readFileSync(dumpPath, 'utf8')
const meta = new Map<number, { anons: string; titleLong: string }>()
for (const row of iterateInsertRows(sql, 'wp_postmeta')) {
  const key = String(row[2])
  if (key !== 'description_anons' && key !== 'title_long') continue
  const id = Number(row[1])
  const current = meta.get(id) || { anons: '', titleLong: '' }
  if (key === 'description_anons') current.anons = String(row[3] ?? '')
  if (key === 'title_long') current.titleLong = String(row[3] ?? '')
  meta.set(id, current)
}

const payload = await getPayload({ config })
const collections = ['pages', 'services'] as const
let updated = 0

for (const collection of collections) {
  let page = 1
  while (true) {
    const result = await payload.find({
      collection,
      limit: 100,
      page,
      depth: 0,
    })
    for (const doc of result.docs) {
      const source = meta.get(Number(doc.wpId))
      if (!source) continue
      const anons = rewriteHtml(source.anons || '')
      const currentBody = String(doc.bodyHtml || '')
      const data: Record<string, unknown> = {}
      if (plain(anons).length > plain(currentBody).length + 80) data.bodyHtml = anons
      const titleLong = plain(source.titleLong)
      const seo = (doc.seo || {}) as { metaTitle?: string | null; metaDescription?: string | null; h1?: string | null; canonical?: string | null; robots?: string | null }
      if (titleLong && titleLong.length > String(seo.h1 || doc.title || '').length) {
        data.seo = {
          metaTitle: seo.metaTitle,
          metaDescription: seo.metaDescription,
          h1: titleLong,
          canonical: seo.canonical,
          robots: seo.robots,
        }
      }
      if (!Object.keys(data).length) continue
      await payload.update({ collection, id: doc.id, data })
      updated += 1
      console.log('body', collection, doc.path)
    }
    if (!result.hasNextPage) break
    page += 1
  }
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
    console.log('menu', locale, 'updated')
  }
}

console.log('updated bodies', updated)
process.exit(0)

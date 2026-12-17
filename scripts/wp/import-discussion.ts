process.env.PAYLOAD_DB_PUSH = 'false'

import fs from 'fs'
import { getPayload } from 'payload'

import config from '../../src/payload.config'
import { iterateInsertRows } from './parse-mysql-inserts.mjs'

const dumpPath =
  process.env.WP_SQL_DUMP ||
  'C:\\Отец\\Backup\\neolines.co.il\\SQL\\01.12.2026\\neolinesco_YebaPqZpU83sTa.sql'

const POST_COLS = [
  'ID', 'post_author', 'post_date', 'post_date_gmt', 'post_content', 'post_title', 'post_excerpt',
  'post_status', 'comment_status', 'ping_status', 'post_password', 'post_name', 'to_ping', 'pinged',
  'post_modified', 'post_modified_gmt', 'post_content_filtered', 'post_parent', 'guid', 'menu_order',
  'post_type', 'post_mime_type', 'comment_count',
]

function rowObject(cols: string[], row: unknown[]) {
  const obj: Record<string, unknown> = {}
  cols.forEach((name, i) => { obj[name] = row[i] })
  return obj
}

function words(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ').filter((word) => word.length > 3)
}

const sql = fs.readFileSync(dumpPath, 'utf8')
const posts = new Map<number, Record<string, unknown>>()
for (const row of iterateInsertRows(sql, 'wp_posts')) {
  const post = rowObject(POST_COLS, row)
  posts.set(Number(post.ID), post)
}

const terms = new Map<number, string>()
for (const row of iterateInsertRows(sql, 'wp_terms')) terms.set(Number(row[0]), String(row[1] || ''))

const keys = new Set(['faq_title', 'faq_content', 'testimonial_title', 'testimonial_content'])
const meta = new Map<number, Record<string, string>>()
for (const row of iterateInsertRows(sql, 'wp_postmeta')) {
  const key = String(row[2])
  if (!keys.has(key)) continue
  const id = Number(row[1])
  if (!meta.has(id)) meta.set(id, {})
  meta.get(id)![key] = String(row[3] ?? '')
}

const testimonials = [...posts.values()]
  .filter((post) => post.post_type === 'wpm-testimonial' && post.post_status === 'publish')
  .map((post) => ({
    title: String(post.post_title || ''),
    content: String(post.post_content || ''),
  }))

const commentsByTerm = new Map<number, { author: string; bodyHtml: string }[]>()
for (const [termId, name] of terms) {
  const ranked = testimonials
    .map((item) => ({
      item,
      score: words(name).filter((word) => `${item.title} ${item.content}`.toLowerCase().includes(word)).length,
    }))
    .filter((entry) => entry.score >= 2)
    .sort((a, b) => b.score - a.score)
  if (!ranked.length) continue
  const best = ranked[0].score
  commentsByTerm.set(
    termId,
    ranked.filter((entry) => entry.score === best).map((entry) => ({
      author: entry.item.title,
      bodyHtml: entry.item.content
        .replace(/https?:\/\/(?:www\.)?neolines\.co\.il\/wp-content\/uploads\//gi, '/media/wp/')
        .replace(/\/wp-content\/uploads\//gi, '/media/wp/'),
    })),
  )
}

const payload = await getPayload({ config })
const collections = ['articles', 'pages', 'services', 'cases'] as const
const index = new Map<number, { collection: (typeof collections)[number]; id: number }>()

for (const collection of collections) {
  const result = await payload.find({ collection, limit: 1000, pagination: false, depth: 0 })
  for (const doc of result.docs) {
    const wpId = Number(doc.wpId)
    if (wpId) index.set(wpId, { collection, id: Number(doc.id) })
  }
  console.log('indexed', collection, result.docs.length)
}

const report = { faq: 0, comments: 0, missing: 0 }
for (const [wpId, fields] of meta) {
  const post = posts.get(wpId)
  if (!post || post.post_status !== 'publish') continue
  const faqHtml = (fields.faq_content || '').trim()
  const commentsCode = (fields.testimonial_content || '').trim()
  if (!faqHtml && !commentsCode) continue
  const target = index.get(wpId)
  if (!target) {
    report.missing += 1
    continue
  }
  const termMatch = commentsCode.match(/tax_term="(\d+)"/)
  const comments = termMatch ? commentsByTerm.get(Number(termMatch[1])) || [] : []
  await payload.update({
    collection: target.collection,
    id: target.id,
    data: {
      faqTitle: fields.faq_title || '',
      faqHtml,
      commentsTitle: fields.testimonial_title || '',
      commentsCode,
      comments,
    },
  })
  if (faqHtml) report.faq += 1
  if (commentsCode) report.comments += 1
  console.log('updated', target.collection, wpId, faqHtml ? 'faq' : '', comments.length ? `comments:${comments.length}` : '')
}

console.log(JSON.stringify(report, null, 2))
process.exit(0)

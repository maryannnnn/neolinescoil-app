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

function plain(value: string) {
  return value.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim()
}

function rewriteHtml(html: string) {
  return html
    .replace(/https?:\/\/(?:www\.)?neolines\.co\.il\/wp-content\/uploads\//gi, '/media/wp/')
    .replace(/\/wp-content\/uploads\//gi, '/media/wp/')
}

const sql = fs.readFileSync(dumpPath, 'utf8')
const content = new Map<number, string>()
for (const row of iterateInsertRows(sql, 'wp_posts')) {
  const post: Record<string, unknown> = {}
  POST_COLS.forEach((name, index) => { post[name] = row[index] })
  const html = String(post.post_content || '')
  if (plain(html).length >= 200) content.set(Number(post.ID), rewriteHtml(html))
}

const payload = await getPayload({ config })
let restored = 0
for (const collection of ['pages', 'services'] as const) {
  let page = 1
  while (true) {
    const result = await payload.find({ collection, limit: 100, page, depth: 0 })
    for (const doc of result.docs) {
      const html = content.get(Number(doc.wpId))
      if (!html) continue
      if (String(doc.bodyHtml || '') === html) continue
      await payload.update({ collection, id: doc.id, data: { bodyHtml: html } })
      restored += 1
      console.log('restored', collection, doc.path)
    }
    if (!result.hasNextPage) break
    page += 1
  }
}
console.log('restored', restored)
process.exit(0)

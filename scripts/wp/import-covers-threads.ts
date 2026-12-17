process.env.PAYLOAD_DB_PUSH = 'false'

import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'

import config from '../../src/payload.config'
import { iterateInsertRows } from './parse-mysql-inserts.mjs'

const dumpPath =
  process.env.WP_SQL_DUMP ||
  'C:\\Отец\\Backup\\neolines.co.il\\SQL\\01.12.2026\\neolinesco_YebaPqZpU83sTa.sql'
const mediaRoot = path.resolve(process.cwd(), 'public/media/wp')

const POST_COLS = [
  'ID', 'post_author', 'post_date', 'post_date_gmt', 'post_content', 'post_title', 'post_excerpt',
  'post_status', 'comment_status', 'ping_status', 'post_password', 'post_name', 'to_ping', 'pinged',
  'post_modified', 'post_modified_gmt', 'post_content_filtered', 'post_parent', 'guid', 'menu_order',
  'post_type', 'post_mime_type', 'comment_count',
]

function parseThread(html: string) {
  const comments: { author: string; bodyHtml: string }[] = []
  const pattern = /<div class="mp-author[^"]*">([\s\S]*?)<\/div>\s*<div class="mp-text">([\s\S]*?)<\/div>/gi
  for (const match of html.matchAll(pattern)) {
    const author = match[1].split(/<span/i)[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    const bodyHtml = match[2].trim()
    if (author && bodyHtml) comments.push({ author, bodyHtml })
  }
  return comments
}

const sql = fs.readFileSync(dumpPath, 'utf8')
const published = new Set<number>()
for (const row of iterateInsertRows(sql, 'wp_posts')) {
  const post: Record<string, unknown> = {}
  POST_COLS.forEach((name, index) => { post[name] = row[index] })
  if (post.post_status === 'publish') published.add(Number(post.ID))
}

const threads = new Map<number, string>()
const thumbs = new Map<number, string>()
const files = new Map<number, string>()
for (const row of iterateInsertRows(sql, 'wp_postmeta')) {
  const id = Number(row[1])
  const key = String(row[2] || '')
  const value = String(row[3] ?? '')
  if (key === 'priziv_content' && value.includes('mp-thread') && published.has(id)) threads.set(id, value)
  if (key === '_thumbnail_id') thumbs.set(id, value)
  if (key === '_wp_attached_file') files.set(id, value)
}

const payload = await getPayload({ config })
const titles = { en: 'Comments', ru: 'Комментарии', he: 'תגובות' }
let covers = 0
let discussions = 0

for (const collection of ['articles', 'cases', 'services', 'pages'] as const) {
  let page = 1
  while (true) {
    const result = await payload.find({ collection, limit: 100, page, depth: 0 })
    for (const doc of result.docs) {
      const wpId = Number(doc.wpId)
      const data: Record<string, unknown> = {}
      const thread = threads.get(wpId)
      if (thread) {
        const comments = parseThread(thread)
        if (comments.length) {
          data.commentsCode = thread
          data.comments = comments
          data.commentsTitle = titles[(doc.locale as keyof typeof titles) || 'en'] || titles.en
        }
      }
      if (collection !== 'pages') {
        const file = files.get(Number(thumbs.get(wpId)))
        if (file) {
          const absolute = path.join(mediaRoot, file)
          if (fs.existsSync(absolute)) data.coverUrl = `/media/wp/${file.replace(/\\/g, '/')}`
        }
      }
      if (!Object.keys(data).length) continue
      await payload.update({ collection, id: doc.id, data })
      if (data.coverUrl) covers += 1
      if (data.commentsCode) {
        discussions += 1
        console.log('thread', collection, doc.locale, doc.path)
      }
    }
    if (!result.hasNextPage) break
    page += 1
  }
}

console.log(JSON.stringify({ covers, discussions, threads: threads.size }))
process.exit(0)

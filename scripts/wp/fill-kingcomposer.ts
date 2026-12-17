process.env.PAYLOAD_DB_PUSH = 'false'

import fs from 'fs'
import { getPayload } from 'payload'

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

function kcToHtml(raw: string) {
  const parts: string[] = []
  const blocks = raw.matchAll(/\[kc_column_text[^\]]*\]([\s\S]*?)\[\/kc_column_text\]/gi)
  for (const block of blocks) {
    const html = block[1].replace(/__empty__/g, '').trim()
    if (plain(html).length > 40) parts.push(html)
  }
  return rewriteHtml(parts.join('\n'))
}

const sql = fs.readFileSync(dumpPath, 'utf8')
const builder = new Map<number, string>()
for (const row of iterateInsertRows(sql, 'wp_postmeta')) {
  if (String(row[2]) !== 'kc_raw_content') continue
  const html = kcToHtml(String(row[3] ?? ''))
  if (plain(html).length > 80) builder.set(Number(row[1]), html)
}

const payload = await getPayload({ config })
let updated = 0
for (const collection of ['pages', 'services'] as const) {
  let page = 1
  while (true) {
    const result = await payload.find({ collection, limit: 100, page, depth: 0 })
    for (const doc of result.docs) {
      const html = builder.get(Number(doc.wpId))
      if (!html) continue
      if (plain(String(doc.bodyHtml || '')).length >= 80) continue
      await payload.update({ collection, id: doc.id, data: { bodyHtml: html } })
      updated += 1
      console.log('kc', collection, doc.path, plain(html).length)
    }
    if (!result.hasNextPage) break
    page += 1
  }
}
console.log('kc updated', updated)
process.exit(0)

import fs from 'fs'
import { iterateInsertRows } from './parse-mysql-inserts.mjs'

const sql = fs.readFileSync(
  'C:\\Отец\\Backup\\neolines.co.il\\SQL\\01.12.2026\\neolinesco_YebaPqZpU83sTa.sql',
  'utf8',
)
const terms = new Map()
for (const row of iterateInsertRows(sql, 'wp_terms')) {
  terms.set(Number(row[0]), { name: row[1], slug: row[2] })
}
const taxByTtid = new Map()
const taxByTerm = new Map()
for (const row of iterateInsertRows(sql, 'wp_term_taxonomy')) {
  taxByTtid.set(Number(row[0]), { termId: Number(row[1]), taxonomy: row[2] })
  if (row[2] === 'wpm-testimonial-category' || row[2] === 'language') {
    taxByTerm.set(`${row[2]}:${row[1]}`, Number(row[0]))
  }
}
const rels = new Map()
for (const row of iterateInsertRows(sql, 'wp_term_relationships')) {
  const id = Number(row[0])
  const tax = taxByTtid.get(Number(row[1]))
  if (!tax) continue
  if (!rels.has(id)) rels.set(id, [])
  const term = terms.get(tax.termId)
  rels.get(id).push({ taxonomy: tax.taxonomy, termId: tax.termId, slug: term?.slug, name: term?.name })
}

const posts = []
for (const row of iterateInsertRows(sql, 'wp_posts')) {
  if (row[20] === 'wpm-testimonial') {
    posts.push({ id: Number(row[0]), status: row[7], title: row[5], terms: rels.get(Number(row[0])) || [] })
  }
}
console.log(JSON.stringify(posts, null, 2))

const codes = []
for (const row of iterateInsertRows(sql, 'wp_postmeta')) {
  if (row[2] !== 'testimonial_content') continue
  const value = String(row[3] || '')
  if (!value.trim()) continue
  codes.push({ postId: Number(row[1]), value: value.slice(0, 180) })
}
console.log('CODES', codes.length)
console.log(codes.filter((c) => posts.some((p) => false) || true).slice(0, 20))

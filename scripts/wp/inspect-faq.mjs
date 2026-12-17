import fs from 'fs'
import { iterateInsertRows } from './parse-mysql-inserts.mjs'

const dump =
  process.env.WP_SQL_DUMP ||
  'C:\\Отец\\Backup\\neolines.co.il\\SQL\\01.12.2026\\neolinesco_YebaPqZpU83sTa.sql'
const sql = fs.readFileSync(dump, 'utf8')
const POST_COLS = ['ID','post_author','post_date','post_date_gmt','post_content','post_title','post_excerpt','post_status','comment_status','ping_status','post_password','post_name','to_ping','pinged','post_modified','post_modified_gmt','post_content_filtered','post_parent','guid','menu_order','post_type','post_mime_type','comment_count']

const posts = new Map()
for (const row of iterateInsertRows(sql, 'wp_posts')) {
  const post = {}
  POST_COLS.forEach((name, i) => { post[name] = row[i] })
  posts.set(Number(post.ID), post)
}

const keys = new Set(['faq_title','faq_content','testimonial_title','testimonial_content'])
const meta = new Map()
for (const row of iterateInsertRows(sql, 'wp_postmeta')) {
  const key = String(row[2])
  if (!keys.has(key)) continue
  const id = Number(row[1])
  if (!meta.has(id)) meta.set(id, {})
  meta.get(id)[key] = String(row[3] ?? '')
}

const byType = {}
let faqN = 0
let codeN = 0
for (const [id, m] of meta) {
  const post = posts.get(id)
  const type = post?.post_type || '?'
  const status = post?.post_status || '?'
  if (m.faq_content && m.faq_content.trim()) {
    faqN += 1
    const k = `${type}:${status}:faq`
    byType[k] = (byType[k] || 0) + 1
  }
  if (m.testimonial_content && m.testimonial_content.trim()) {
    codeN += 1
    const k = `${type}:${status}:comments`
    byType[k] = (byType[k] || 0) + 1
  }
}

const testimonials = [...posts.values()].filter((p) => p.post_type === 'wpm-testimonial' && p.post_status === 'publish')
console.log(JSON.stringify({
  faqNonEmpty: faqN,
  commentCodes: codeN,
  byType,
  testimonials: testimonials.length,
  sampleTestimonial: testimonials.slice(0, 2).map((p) => ({
    id: p.ID,
    title: p.post_title,
    content: String(p.post_content).slice(0, 240),
  })),
}, null, 2))

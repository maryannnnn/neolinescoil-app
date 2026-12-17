import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import { iterateInsertRows } from './parse-mysql-inserts.mjs'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const dumpPath =
  process.env.WP_SQL_DUMP ||
  'C:\\Отец\\Backup\\neolines.co.il\\SQL\\01.12.2026\\neolinesco_YebaPqZpU83sTa.sql'
const outDir = path.resolve(dirname, '../../.wp-source/inventory')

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
  '_yoast_wpseo_opengraph-image',
  '_yoast_wpseo_opengraph-image-id',
  '_thumbnail_id',
  'custom-permalink',
  'custom_uri',
  'permalink-manager-uri',
  '_elementor_edit_mode',
  '_wp_attached_file',
  '_wp_attachment_image_alt',
  '_menu_item_url',
  '_menu_item_object',
  '_menu_item_object_id',
  '_menu_item_menu_item_parent',
  '_menu_item_type',
])

function rowObject(cols, row) {
  const obj = {}
  cols.forEach((name, i) => {
    obj[name] = row[i]
  })
  return obj
}

function normalizePath(raw) {
  if (!raw) return ''
  let value = String(raw).trim()
  value = value.replace(/^https?:\/\/neolines\.co\.il/i, '')
  value = value.replace(/^https?:\/\/www\.neolines\.co\.il/i, '')
  if (!value.startsWith('/')) value = `/${value}`
  value = value.split('?')[0].split('#')[0]
  if (value.length > 1 && !value.endsWith('/')) value += '/'
  return value
}

function localeFromPath(urlPath) {
  if (urlPath.startsWith('/ru/') || urlPath === '/ru/') return 'ru'
  if (urlPath.startsWith('/he/') || urlPath === '/he/') return 'he'
  return 'en'
}

function classify(post, urlPath) {
  const type = post.post_type
  const p = urlPath.toLowerCase()
  if (type === 'post') return 'article'
  if (type === 'crp_project' || type === 'project' || type === 'portfolio' || type === 'case') return 'case'
  if (p.includes('/portfolio') || p.includes('/case-stud') || p.includes('/cases') || p.includes('/projects')) {
    return 'case'
  }
  if (p.includes('/services/') || p.includes('/service/') || type === 'service') return 'service'
  if (type === 'page') return 'page'
  return type
}

console.log('Reading dump...')
const sql = fs.readFileSync(dumpPath, 'utf8')
console.log('Dump bytes', sql.length)

const posts = []
const typeCounts = {}
const statusCounts = {}
for (const row of iterateInsertRows(sql, 'wp_posts')) {
  const post = rowObject(POST_COLS, row)
  typeCounts[post.post_type] = (typeCounts[post.post_type] || 0) + 1
  const key = `${post.post_type}:${post.post_status}`
  statusCounts[key] = (statusCounts[key] || 0) + 1
  posts.push(post)
}
console.log('Posts parsed', posts.length)

const terms = new Map()
for (const row of iterateInsertRows(sql, 'wp_terms')) {
  terms.set(Number(row[0]), { id: Number(row[0]), name: row[1], slug: row[2] })
}

const taxonomies = new Map()
for (const row of iterateInsertRows(sql, 'wp_term_taxonomy')) {
  taxonomies.set(Number(row[0]), {
    termTaxonomyId: Number(row[0]),
    termId: Number(row[1]),
    taxonomy: row[2],
    description: row[3],
    parent: Number(row[4]),
    count: Number(row[5]),
  })
}

const relationships = []
for (const row of iterateInsertRows(sql, 'wp_term_relationships')) {
  relationships.push({ objectId: Number(row[0]), termTaxonomyId: Number(row[1]) })
}

const postLang = new Map()
const postTerms = new Map()
for (const rel of relationships) {
  const tax = taxonomies.get(rel.termTaxonomyId)
  if (!tax) continue
  const term = terms.get(tax.termId)
  if (!term) continue
  if (!postTerms.has(rel.objectId)) postTerms.set(rel.objectId, [])
  postTerms.get(rel.objectId).push({ taxonomy: tax.taxonomy, slug: term.slug, name: term.name, parent: tax.parent })
  if (tax.taxonomy === 'language') {
    postLang.set(rel.objectId, term.slug)
  }
}

const meta = new Map()
let metaKept = 0
for (const row of iterateInsertRows(sql, 'wp_postmeta')) {
  const postId = Number(row[1])
  const key = row[2]
  if (!META_KEYS.has(key)) continue
  if (!meta.has(postId)) meta.set(postId, {})
  meta.get(postId)[key] = row[3]
  metaKept += 1
}
console.log('Postmeta keys kept', metaKept)

const publishedTypes = new Set(['page', 'post', 'crp_project', 'project', 'portfolio', 'service'])
const records = []
const localeCounts = { en: 0, ru: 0, he: 0, unknown: 0 }
const kindCounts = {}

for (const post of posts) {
  if (!['publish', 'inherit'].includes(post.post_status) && post.post_type !== 'attachment') continue
  const m = meta.get(Number(post.ID)) || {}
  const custom = m['permalink-manager-uri'] || m.custom_uri || m['custom-permalink'] || ''
  const urlPath = normalizePath(custom) || normalizePath(new URL(String(post.guid).replace(/&amp;/g, '&'), 'https://neolines.co.il').pathname)
  const lang = postLang.get(Number(post.ID)) || (urlPath ? localeFromPath(urlPath) : 'unknown')
  const kind = classify(post, urlPath)
  if (post.post_status === 'publish') {
    localeCounts[lang] = (localeCounts[lang] || 0) + 1
    kindCounts[kind] = (kindCounts[kind] || 0) + 1
  }
  if (post.post_status !== 'publish' && post.post_type !== 'attachment' && post.post_type !== 'nav_menu_item') continue
  records.push({
    wpId: Number(post.ID),
    type: post.post_type,
    kind,
    status: post.post_status,
    locale: lang,
    title: post.post_title,
    slug: post.post_name,
    path: urlPath,
    parent: Number(post.post_parent) || 0,
    date: post.post_date,
    excerpt: post.post_excerpt,
    mime: post.post_mime_type,
    guid: post.guid,
    attachedFile: m._wp_attached_file || '',
    alt: m._wp_attachment_image_alt || '',
    thumbnailId: m._thumbnail_id ? Number(m._thumbnail_id) : null,
    seoTitle: m._yoast_wpseo_title || '',
    seoDescription: m._yoast_wpseo_metadesc || '',
    canonical: m._yoast_wpseo_canonical || '',
    ogImage: m._yoast_wpseo_opengraph_image || m['_yoast_wpseo_opengraph-image'] || '',
    elementor: m._elementor_edit_mode === 'builder',
    terms: postTerms.get(Number(post.ID)) || [],
    contentLength: String(post.post_content || '').length,
  })
}

const attachments = records.filter((r) => r.type === 'attachment')
const content = records.filter((r) => r.status === 'publish' && r.type !== 'attachment' && r.type !== 'nav_menu_item')
const menus = records.filter((r) => r.type === 'nav_menu_item')

fs.mkdirSync(outDir, { recursive: true })
const summary = {
  dumpPath,
  postCount: posts.length,
  typeCounts,
  statusCounts,
  localeCounts,
  kindCounts,
  publishedContent: content.length,
  attachments: attachments.length,
  menuItems: menus.length,
  languageTerms: [...terms.values()]
    .filter((t) => [...taxonomies.values()].some((tax) => tax.termId === t.id && tax.taxonomy === 'language'))
    .map((t) => t.slug),
  taxonomies: [...new Set([...taxonomies.values()].map((t) => t.taxonomy))],
}

fs.writeFileSync(path.join(outDir, 'summary.json'), JSON.stringify(summary, null, 2))
fs.writeFileSync(path.join(outDir, 'content.json'), JSON.stringify(content, null, 2))
fs.writeFileSync(
  path.join(outDir, 'attachments.json'),
  JSON.stringify(
    attachments.map((a) => ({
      wpId: a.wpId,
      title: a.title,
      slug: a.slug,
      mime: a.mime,
      guid: a.guid,
      attachedFile: a.attachedFile,
      alt: a.alt,
      parent: a.parent,
    })),
    null,
    2,
  ),
)
fs.writeFileSync(path.join(outDir, 'menus.json'), JSON.stringify(menus, null, 2))
fs.writeFileSync(
  path.join(outDir, 'registry.md'),
  [
    '# WordPress inventory (01.12.2026 dump)',
    '',
    `Published content records: ${content.length}`,
    `Attachments: ${attachments.length}`,
    `Menu items: ${menus.length}`,
    '',
    '## Post types',
    ...Object.entries(typeCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `- ${k}: ${v}`),
    '',
    '## Published by language',
    ...Object.entries(localeCounts).map(([k, v]) => `- ${k}: ${v}`),
    '',
    '## Published by kind',
    ...Object.entries(kindCounts).map(([k, v]) => `- ${k}: ${v}`),
    '',
  ].join('\n'),
)

console.log(JSON.stringify(summary, null, 2))

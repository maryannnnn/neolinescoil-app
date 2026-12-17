import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { iterateInsertRows } from './parse-mysql-inserts.mjs'

const dir = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(dir, '../..')
const dumpPath = 'C:\\Отец\\Backup\\neolines.co.il\\SQL\\01.12.2026\\neolinesco_YebaPqZpU83sTa.sql'
const apply = process.argv.includes('--apply')

const sql = fs.readFileSync(dumpPath, 'utf8')
const galleryIds = new Map()
const attached = new Map()
const postAlbums = new Map()

function galleryIdList(value) {
  const block = String(value).match(/s:3:"ids";a:\d+:\{([^}]*)\}/)
  if (!block) return []
  return [...block[1].matchAll(/i:\d+;i:(\d+);/g)].map((match) => Number(match[1]))
}

function rememberAlbum(postId, galleryId) {
  const key = Number(postId)
  const current = postAlbums.get(key) || []
  const id = Number(galleryId)
  if (!current.includes(id)) current.push(id)
  postAlbums.set(key, current)
}

for (const row of iterateInsertRows(sql, 'wp_postmeta')) {
  const postId = Number(row[1])
  const key = String(row[2] || '')
  const value = row[3] == null ? '' : String(row[3])
  if (key === '_rl_images') galleryIds.set(postId, galleryIdList(value))
  if (key === '_wp_attached_file' && value) attached.set(postId, value.replace(/\\/g, '/'))
  for (const match of value.matchAll(/\[rl_gallery id="(\d+)"\]/g)) rememberAlbum(postId, match[1])
}

for (const row of iterateInsertRows(sql, 'wp_posts')) {
  const postId = Number(row[0])
  const content = row[4] == null ? '' : String(row[4])
  for (const match of content.matchAll(/\[rl_gallery id="(\d+)"\]/g)) rememberAlbum(postId, match[1])
}

function urlsFor(galleryId) {
  const ids = galleryIds.get(Number(galleryId)) || []
  const urls = []
  for (const id of ids) {
    const file = attached.get(id)
    if (!file) continue
    const url = `/media/wp/${file}`
    const disk = path.join(root, 'public', url.replace(/^\//, '').replace(/\//g, path.sep))
    if (fs.existsSync(disk)) urls.push(url)
  }
  return urls
}

const albums = []
for (const [postId, ids] of postAlbums) {
  const urls = []
  for (const id of ids) {
    for (const url of urlsFor(id)) {
      if (!urls.includes(url)) urls.push(url)
    }
  }
  if (urls.length) albums.push({ wpId: postId, galleryIds: ids, urls })
}

const outPath = path.join(dir, 'albums.json')
fs.writeFileSync(outPath, JSON.stringify(albums, null, 2))
console.log(`albums ${albums.length} galleries ${galleryIds.size} written ${outPath}`)
console.log(
  albums
    .slice(0, 8)
    .map((item) => `${item.wpId} g=${item.galleryIds.join(',')} n=${item.urls.length}`)
    .join('\n'),
)

const tunitsky = albums.find((item) => item.galleryIds.includes(7048) || item.wpId === 7048)
console.log('tunitsky gallery files', (galleryIds.get(7048) || []).length, 'linked posts', albums.filter((item) => item.galleryIds.includes(7048)).map((item) => item.wpId).join(','))

if (!apply) process.exit(0)

const manufacturingRoot = path.resolve(dir, '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 1,
})

const client = await pool.connect()
try {
  await client.query('begin')
  await client.query(`alter table neolines.nl_cases add column if not exists album_urls text`)
  await client.query(`alter table neolines.nl_articles add column if not exists album_urls text`)
  await client.query(`alter table neolines.nl_pages add column if not exists album_urls text`)
  await client.query(`alter table neolines.nl_services add column if not exists album_urls text`)

  let updated = 0
  for (const album of albums) {
    const payload = JSON.stringify(album.urls)
    for (const table of ['nl_cases', 'nl_articles', 'nl_pages', 'nl_services']) {
      const result = await client.query(
        `update neolines.${table} set album_urls = $1 where wp_id = $2 and (album_urls is null or album_urls = '')`,
        [payload, album.wpId],
      )
      updated += result.rowCount
    }
  }

  const articleCols = await client.query(
    `select column_name from information_schema.columns where table_schema = 'neolines' and table_name = 'nl_articles' order by ordinal_position`,
  )
  const caseCols = await client.query(
    `select column_name from information_schema.columns where table_schema = 'neolines' and table_name = 'nl_cases' order by ordinal_position`,
  )
  const articleSet = new Set(articleCols.rows.map((row) => row.column_name))
  const shared = caseCols.rows
    .map((row) => row.column_name)
    .filter((name) => name !== 'id' && articleSet.has(name))

  const existing = await client.query(
    `select id, path, locale, wp_id from neolines.nl_articles where path ilike '%tunitski%' or wp_id in (7050, 7082, 7092)`,
  )
  const alreadyCases = await client.query(
    `select id, path, locale from neolines.nl_cases where path ilike '%tunitski%' or wp_id in (7050, 7082, 7092)`,
  )
  console.log('tunitsky articles', existing.rows)
  console.log('tunitsky cases', alreadyCases.rows)

  const childTables = await client.query(
    `select table_name from information_schema.tables
     where table_schema = 'neolines' and table_name like 'nl_articles\\_%'`,
  )
  const moved = []
  for (const row of existing.rows) {
    let caseId = alreadyCases.rows.find((item) => item.path === row.path)?.id
    if (!caseId) {
      const cols = shared.map((name) => `"${name}"`).join(', ')
      const inserted = await client.query(
        `insert into neolines.nl_cases (${cols}) select ${cols} from neolines.nl_articles where id = $1 returning id, path, locale`,
        [row.id],
      )
      caseId = inserted.rows[0].id
      moved.push(inserted.rows[0])
    }
    for (const child of childTables.rows) {
      const caseTable = child.table_name.replace('nl_articles_', 'nl_cases_')
      const exists = await client.query(
        `select 1 from information_schema.tables where table_schema = 'neolines' and table_name = $1`,
        [caseTable],
      )
      if (!exists.rowCount) continue
      const cols = await client.query(
        `select column_name from information_schema.columns
         where table_schema = 'neolines' and table_name = $1 and column_name <> 'id'`,
        [child.table_name],
      )
      const names = cols.rows.map((item) => item.column_name)
      if (!names.includes('_parent_id')) continue
      const selectList = names
        .map((name) => (name === '_parent_id' ? '$2' : `"${name}"`))
        .join(', ')
      const insertList = names.map((name) => `"${name}"`).join(', ')
      await client.query(
        `insert into neolines.${caseTable} (${insertList})
         select ${selectList} from neolines.${child.table_name} where _parent_id = $1`,
        [row.id, caseId],
      )
      await client.query(`delete from neolines.${child.table_name} where _parent_id = $1`, [row.id])
    }
    await client.query(`delete from neolines.nl_articles where id = $1`, [row.id])
  }

  const covers = await client.query(
    `select cover_url, count(*)::int as n from neolines.nl_articles where cover_url like '/media/covers/%' group by cover_url order by n desc`,
  )
  const locales = await client.query(
    `select locale, count(*)::int as n from neolines.nl_cases group by locale order by locale`,
  )
  await client.query('commit')
  console.log('album rows updated', updated)
  console.log('moved', moved)
  console.log('article cover dupes', covers.rows)
  console.log('cases by locale', locales.rows)
} catch (error) {
  await client.query('rollback')
  throw error
} finally {
  client.release()
  await pool.end()
}

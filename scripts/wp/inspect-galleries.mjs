import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { iterateInsertRows } from './parse-mysql-inserts.mjs'

const dir = path.dirname(fileURLToPath(import.meta.url))
const dumpPath = 'C:\\Отец\\Backup\\neolines.co.il\\SQL\\01.12.2026\\neolinesco_YebaPqZpU83sTa.sql'
const sql = fs.readFileSync(dumpPath, 'utf8')
const files = new Map()
const galleries = []

for (const row of iterateInsertRows(sql, 'wp_postmeta')) {
  const postId = Number(row[1])
  const key = String(row[2] || '')
  const value = row[3] == null ? '' : String(row[3])
  if (key === '_wp_attached_file' && value) files.set(postId, value.replace(/\\/g, '/'))
  if (!value.includes('custom_gallery')) continue
  const ids = [...value.matchAll(/\[custom_gallery[^\]]*source=\\?"media:\s*([0-9,\s]+)/g)].flatMap((match) =>
    match[1].split(',').map((id) => Number(id.trim())).filter(Boolean),
  )
  if (ids.length) galleries.push({ wpId: postId, key, ids })
}

const root = path.resolve(dir, '../..')
const resolved = galleries.map((item) => ({
  wpId: item.wpId,
  key: item.key,
  urls: item.ids
    .map((id) => files.get(id))
    .filter(Boolean)
    .map((file) => `/media/wp/${file}`)
    .filter((url) => fs.existsSync(path.join(root, 'public', url.slice(1).replace(/\//g, path.sep)))),
}))
fs.writeFileSync(path.join(dir, 'project-galleries.json'), JSON.stringify(resolved, null, 2))
console.log('galleries', resolved.length, 'with files', resolved.filter((item) => item.urls.length).length)
console.log('education', resolved.find((item) => item.wpId === 3996))

const manufacturingRoot = path.resolve(dir, '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 1,
  connectionTimeoutMillis: 20000,
})
const client = await pool.connect()
const cases = await client.query(
  `select locale, path, cover_url, left(coalesce(album_urls,''), 12) as album,
          (body_html ilike '%Project Gallery%' or body_html ilike '%Галерея проекта%') as gallery_heading
   from neolines.nl_cases
   where path not ilike '%__trashed%' and path not ilike '%new-automation%'
   order by locale, path`,
)
const studies = await client.query(
  `select locale, count(*)::int as n,
          count(*) filter (where cover_url is not null and cover_url <> '')::int as covers,
          count(*) filter (where cover_url like '/media/covers/%')::int as generated,
          count(*) filter (where cover_url like '/media/wp/%')::int as wp
   from neolines.nl_articles
   where path ilike '%/case-studies/%'
   group by locale
   order by locale`,
)
const eduCases = await client.query(
  `select locale::text, path, cover_url, album_urls is not null as album
   from neolines.nl_cases where path ilike '%education%' or title ilike '%education to industry%'`,
)
const eduArticles = await client.query(
  `select locale::text, path, cover_url, album_urls is not null as album
   from neolines.nl_articles where path ilike '%education%' or title ilike '%education to industry%'`,
)
const edu = { cases: eduCases.rows, articles: eduArticles.rows }
console.log('portfolio', cases.rows)
console.log('studies', studies.rows)
console.log('edu', edu.rows)
client.release()
await pool.end()

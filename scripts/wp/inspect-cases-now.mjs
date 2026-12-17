import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.dirname(fileURLToPath(import.meta.url))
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
const tun = await client.query(
  `select 'cases' as src, locale::text, title, path, cover_url, published_at
   from neolines.nl_cases where path ilike '%tunitsk%' or title ilike '%tunitsk%' or title ilike '%туниц%'
   union all
   select 'articles', locale::text, title, path, cover_url, published_at
   from neolines.nl_articles where path ilike '%tunitsk%' or title ilike '%tunitsk%' or title ilike '%туниц%'`,
)
const studies = await client.query(
  `select locale::text, title, path, cover_url
   from neolines.nl_articles
   where path ilike '%/case-studies/%' and path not ilike '%__trashed%' and path not ilike '%new-automation%'
   order by locale, path`,
)
const avenue = await client.query(
  `select locale::text, title, path, cover_url, wp_id
   from neolines.nl_articles
   where path ilike '%avenue-of-stars%' or title ilike '%алл%' or title ilike '%звезд%' or title ilike '%כוכב%'
   order by locale, path`,
)
const noindex = await client.query(
  `select count(*)::int as n from (
     select seo_robots from neolines.nl_articles where seo_robots ilike '%noindex%'
     union all select seo_robots from neolines.nl_cases where seo_robots ilike '%noindex%'
     union all select seo_robots from neolines.nl_pages where seo_robots ilike '%noindex%'
     union all select seo_robots from neolines.nl_services where seo_robots ilike '%noindex%'
   ) s`,
)
console.log('TUNITSKY')
console.log(tun.rows)
console.log('AVENUE')
console.log(avenue.rows)
console.log('NOINDEX', noindex.rows)
console.log('STUDIES', studies.rows.length)
for (const row of studies.rows) {
  console.log([row.locale, row.cover_url, row.title].join(' | '))
}
client.release()
await pool.end()

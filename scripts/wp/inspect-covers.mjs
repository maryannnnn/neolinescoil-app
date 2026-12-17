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
const generated = await client.query(
  `select locale::text, title, path, cover_url
   from neolines.nl_articles
   where path ilike '%/case-studies/%' and cover_url like '/media/covers/%'
   order by path`,
)
const avenue = await client.query(
  `select wp_id, substring(body_html from greatest(position('Project Gallery' in body_html) - 40, 1) for 500) as snippet
   from neolines.nl_cases where path ilike '%avenue%'`,
)
const missing = await client.query(
  `select wp_id, path from neolines.nl_cases
   where body_html ilike '%Project Gallery%' and coalesce(album_urls, '') = ''`,
)
const shots = await client.query(
  `select locale::text, path, substring(body_html from 'src="([^"]+)"') as first_img
   from neolines.nl_articles
   where cover_url like '/media/covers/%' and path ilike '%/case-studies/%'`,
)
const edu = await client.query(
  `select locale::text, path, album_urls is not null as album,
          case when album_urls is null or album_urls = '' then 0 else jsonb_array_length(album_urls::jsonb) end as n
   from neolines.nl_articles
   where title ilike '%education to industry%' or path ilike '%education-to-industry%'`,
)
console.log('edu articles', edu.rows)
console.log('first img', shots.rows)
console.log('avenue', avenue.rows)
console.log('missing gallery rows', missing.rows)
client.release()
await pool.end()

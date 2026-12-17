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
const rows = await pool.query(
  `select locale::text, path, title, cover_url from neolines.nl_articles
   where path ilike '%/case-studies/%' and path not ilike '%__trashed%'
   order by cover_url, path`,
)
for (const row of rows.rows) {
  const file = String(row.cover_url || '').split('/').pop()
  console.log(`${row.locale}\t${file}\t${row.title}`)
}
await pool.end()

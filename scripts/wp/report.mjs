import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'

const manufacturingRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false }, max: 1 })

const q = async (sql) => (await pool.query(sql)).rows
const isolation = await q(
  "select current_database() as db, (select count(*)::int from information_schema.tables where table_schema='public') as public_tables, (select count(*)::int from information_schema.tables where table_schema='neolines') as neolines_tables",
)
const counts = await q(`
  select 'pages' as kind, locale::text, count(*)::int as n from neolines.nl_pages group by locale
  union all select 'services', locale::text, count(*)::int from neolines.nl_services group by locale
  union all select 'articles', locale::text, count(*)::int from neolines.nl_articles group by locale
  union all select 'cases', locale::text, count(*)::int from neolines.nl_cases group by locale
  union all select 'nav', locale::text, count(*)::int from neolines.nl_nav_menus group by locale
  order by 1,2
`)
console.log(JSON.stringify({ isolation, counts }, null, 2))
await pool.end()

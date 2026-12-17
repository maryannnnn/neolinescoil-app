import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'

const manufacturingRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false }, max: 1 })

const rows = await pool.query(`
  select 'pages' as kind, locale::text, path from neolines.nl_pages
  where path ilike '%company%' or path ilike '%contact%' or path ilike '%pricing%' or path ilike '%case-stud%'
  union all
  select 'services', locale::text, path from neolines.nl_services
  where path ilike '%enterprise%' or path ilike '%seo-services%' or path ilike '%contact%'
  union all
  select 'articles', locale::text, path from neolines.nl_articles
  where path ilike '%media%' or path ilike '%faq%' or path ilike '%novost%' or path ilike '%case-stud%'
  union all
  select 'cases', locale::text, path from neolines.nl_cases
`)
const grouped = {}
for (const row of rows.rows) {
  const key = row.kind
  grouped[key] = grouped[key] || []
  grouped[key].push(`${row.locale} ${row.path}`)
}
for (const [key, list] of Object.entries(grouped)) {
  console.log('\n##', key, list.length)
  console.log(list.slice(0, 40).join('\n'))
}
await pool.end()

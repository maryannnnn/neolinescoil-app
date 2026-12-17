import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'

const manufacturingRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false }, max: 1 })

for (const table of ['nl_cases', 'nl_articles', 'nl_services']) {
  const rows = await pool.query(`
    select locale::text, title, path, coalesce(cover_url,'') as cover,
      length(coalesce(body_html,''))::int as body
    from neolines.${table}
    where locale::text = 'en'
    order by published_at desc nulls last
    limit ${table === 'nl_cases' ? 30 : 8}
  `)
  console.log('\n##', table, rows.rowCount)
  for (const row of rows.rows) {
    console.log(`${row.body}\t${row.cover || 'NO'}\t${row.title}\t${row.path}`)
  }
  const counts = await pool.query(`
    select locale::text, count(*)::int as n, count(cover_url)::int as covers
    from neolines.${table} group by locale::text order by 1
  `)
  console.log(counts.rows)
}
await pool.end()

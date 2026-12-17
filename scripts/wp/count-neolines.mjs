import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'

const manufacturingRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false }, max: 1 })
const rows = await pool.query(
  "select table_name, (xpath('row/cnt/text()', query_to_xml(format('select count(*) as cnt from neolines.%I', table_name), false, true, '')))[1]::text::int as n from information_schema.tables where table_schema = 'neolines' and table_type = 'BASE TABLE' order by 1",
)
console.log(rows.rows.map((r) => `${r.table_name}:${r.n}`).join('\n'))
await pool.end()

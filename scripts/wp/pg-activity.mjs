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
  "select state, wait_event_type, wait_event, left(query, 120) as query from pg_stat_activity where datname = current_database() and query not ilike '%pg_stat_activity%'",
)
console.log(JSON.stringify(rows.rows, null, 2))
await pool.end()

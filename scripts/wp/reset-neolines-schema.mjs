import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const manufacturingRoot = path.resolve(dirname, '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 1,
})

const before = await pool.query(
  "select (select count(*)::int from information_schema.tables where table_schema = 'public') as public_tables, (select count(*)::int from information_schema.tables where table_schema = 'neolines') as neolines_tables, (select string_agg(table_name, ',' order by table_name) from information_schema.tables where table_schema = 'neolines') as neolines_names",
)
console.log('BEFORE', JSON.stringify(before.rows[0], null, 2))
if (before.rows[0].public_tables !== 234) {
  console.error('PUBLIC_TABLE_COUNT_CHANGED_ABORT')
  process.exit(2)
}

await pool.query('DROP SCHEMA IF EXISTS neolines CASCADE')
await pool.query('CREATE SCHEMA neolines')

const after = await pool.query(
  "select (select count(*)::int from information_schema.tables where table_schema = 'public') as public_tables, (select count(*)::int from information_schema.tables where table_schema = 'neolines') as neolines_tables",
)
console.log('AFTER', JSON.stringify(after.rows[0], null, 2))
if (after.rows[0].public_tables !== 234) {
  console.error('PUBLIC_CHANGED_AFTER_ABORT')
  process.exit(3)
}
await pool.end()

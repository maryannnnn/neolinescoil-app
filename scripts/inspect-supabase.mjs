import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const manufacturingRoot = path.resolve(dirname, '../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')

config({ path: path.join(manufacturingRoot, '.env') })

const url = process.env.DATABASE_URL
if (!url) {
  console.error('NO_DATABASE_URL')
  process.exit(1)
}

const pool = new pg.Pool({
  connectionString: url,
  ssl: { rejectUnauthorized: false },
  max: 1,
  connectionTimeoutMillis: 20000,
})

const q = async (sql) => (await pool.query(sql)).rows

try {
  const info = await q(
    "select current_database() as db, current_user as usr, current_schema() as schema, current_setting('search_path') as search_path",
  )
  const schemas = await q(
    "select nspname from pg_namespace where nspname not like 'pg_%' and nspname <> 'information_schema' order by 1",
  )
  const dbs = await q('select datname from pg_database where datistemplate = false order by 1')
  const pubTables = await q(
    "select count(*)::int as n from information_schema.tables where table_schema = 'public'",
  )
  const neoExists = await q("select exists(select 1 from pg_namespace where nspname = 'neolines') as exists")
  const canCreate = await q(
    "select has_database_privilege(current_user, current_database(), 'CREATE') as can_create_in_db",
  )
  const samplePublic = await q(
    "select table_name from information_schema.tables where table_schema = 'public' order by 1 limit 20",
  )
  console.log(
    JSON.stringify(
      { info, schemas, dbs, pubTables, neoExists, canCreate, samplePublic },
      null,
      2,
    ),
  )
} catch (error) {
  console.error('QUERY_ERROR', error instanceof Error ? error.message : error)
  process.exit(2)
} finally {
  await pool.end()
}

import { createRequire } from 'module'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const neolinesRoot = path.resolve(dirname, '..')
const manufacturingRoot = path.resolve(dirname, '../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')

function upsertEnv(text, key, value) {
  const line = `${key}=${value}`
  const re = new RegExp(`^${key}=.*$`, 'm')
  if (re.test(text)) return text.replace(re, line)
  return `${text.replace(/\s+$/, '')}\n${line}\n`
}

const manufacturingEnvPath = path.join(manufacturingRoot, '.env')
if (!fs.existsSync(manufacturingEnvPath)) {
  console.error('MISSING_MANUFACTURING_ENV')
  process.exit(1)
}

const manufacturingEnv = fs.readFileSync(manufacturingEnvPath, 'utf8')
const databaseUrlMatch = manufacturingEnv.match(/^DATABASE_URL=(.*)$/m)
if (!databaseUrlMatch) {
  console.error('MISSING_DATABASE_URL')
  process.exit(1)
}

config({ path: manufacturingEnvPath })
const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) {
  console.error('UNPARSED_DATABASE_URL')
  process.exit(1)
}

const neolinesEnvPath = path.join(neolinesRoot, '.env')
let neolinesEnv = fs.existsSync(neolinesEnvPath) ? fs.readFileSync(neolinesEnvPath, 'utf8') : ''
neolinesEnv = upsertEnv(neolinesEnv, 'DATABASE_URL', databaseUrlMatch[1])
neolinesEnv = upsertEnv(neolinesEnv, 'PAYLOAD_DB_PUSH', 'false')
if (!/^PAYLOAD_SECRET=/m.test(neolinesEnv)) {
  console.error('MISSING_PAYLOAD_SECRET')
  process.exit(1)
}
fs.writeFileSync(neolinesEnvPath, neolinesEnv)

const pool = new pg.Pool({
  connectionString: databaseUrl,
  ssl: { rejectUnauthorized: false },
  max: 1,
  connectionTimeoutMillis: 20000,
})

try {
  await pool.query('CREATE SCHEMA IF NOT EXISTS neolines')
  const info = await pool.query(
    "select current_database() as db, exists(select 1 from pg_namespace where nspname = 'neolines') as schema_exists, (select count(*)::int from information_schema.tables where table_schema = 'public') as public_tables, (select count(*)::int from information_schema.tables where table_schema = 'neolines') as neolines_tables",
  )
  console.log(JSON.stringify({ ok: true, ...info.rows[0] }, null, 2))
} catch (error) {
  console.error('SCHEMA_ERROR', error instanceof Error ? error.message : error)
  process.exit(2)
} finally {
  await pool.end()
}

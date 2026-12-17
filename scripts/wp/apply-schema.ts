process.env.PAYLOAD_DB_PUSH = 'true'

import { getPayload } from 'payload'

import config from '../../src/payload.config'
import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'

const payload = await getPayload({ config })
const collections = Object.keys(payload.collections)
console.log('PAYLOAD_CONNECTED', collections.join(','))

const manufacturingRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config: loadEnv } = requireFromManufacturing('dotenv')
loadEnv({ path: path.join(manufacturingRoot, '.env') })

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 1,
})
const result = await pool.query(
  "select current_database() as db, (select count(*)::int from information_schema.tables where table_schema = 'public') as public_tables, (select count(*)::int from information_schema.tables where table_schema = 'neolines') as neolines_tables",
)
console.log(JSON.stringify(result.rows[0], null, 2))
await pool.end()
process.exit(0)

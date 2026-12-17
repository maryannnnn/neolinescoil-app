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
  select locale::text, path from neolines.nl_articles
  where locale::text <> 'en'
  order by path
`)
console.log(rows.rows.map((row) => `${row.locale} ${row.path}`).join('\n'))
await pool.end()

import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.dirname(fileURLToPath(import.meta.url))
const manufacturingRoot = path.resolve(dir, '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 1,
  connectionTimeoutMillis: 20000,
})
const rows = await pool.query(`select id, "from", "to", permanent from neolines.nl_redirects`)
console.log(rows.rows)
await pool.end()

const urls = [
  'http://localhost:3000/he/case-studies/digital-services/organic-seo/he-creative-agency-avenue-of-stars-6324',
  'http://localhost:3000/he/case-studies/he-digital-services/organic-seo/creative-agency-avenue-of-stars',
]
for (const url of urls) {
  const response = await fetch(url, { redirect: 'manual' })
  console.log(response.status, response.headers.get('location'), url)
}

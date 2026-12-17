import fs from 'fs'
import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const nav = fs.readFileSync(path.join(root, 'src/config/navigation.ts'), 'utf8')
const hrefs = [...nav.matchAll(/"(\/[^"]+)"/g)].map((match) => match[1])
const unique = [...new Set(hrefs)].map((href) => (href.endsWith('/') ? href : `${href}/`))

const manufacturingRoot = path.resolve(root, '../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false }, max: 1 })
const rows = await pool.query(`
  select path from neolines.nl_pages
  union select path from neolines.nl_services
  union select path from neolines.nl_articles
  union select path from neolines.nl_cases
`)
const paths = new Set(rows.rows.map((row) => row.path))
const missing = unique.filter((href) => !paths.has(href))
console.log('menu', unique.length, 'missing', missing.length)
console.log(missing.join('\n'))
await pool.end()

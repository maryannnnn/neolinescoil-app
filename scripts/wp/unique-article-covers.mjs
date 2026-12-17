import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(dir, '../..')
const manufacturingRoot = path.resolve(dir, '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })

const reserved = new Set([
  'cover-ai-visibility.jpg',
  'cover-aeo.jpg',
  'cover-geo.jpg',
  'cover-ai-search.jpg',
  'cover-ai-strategy.jpg',
])
const covers = fs
  .readdirSync(path.join(root, 'public/media/covers'))
  .filter((name) => name.startsWith('cover-') && name.endsWith('.jpg') && !reserved.has(name))
  .sort()
  .map((name) => `/media/covers/${name}`)

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 1,
  connectionTimeoutMillis: 20000,
})

const client = await pool.connect()
try {
  const rows = await client.query(
    `select id, locale, path, cover_url
     from neolines.nl_articles
     where cover_url like '/media/covers/%'
     order by locale, path`,
  )
  const byLocale = new Map()
  for (const row of rows.rows) {
    const list = byLocale.get(row.locale) || []
    list.push(row)
    byLocale.set(row.locale, list)
  }
  console.log('pool', covers.length, 'articles', rows.rows.length)
  for (const [locale, list] of byLocale) console.log(locale, list.length)

  const used = new Map()
  const updates = []
  const offset = { en: 0, ru: 16, he: 32 }
  for (const [locale, list] of byLocale) {
    const taken = new Set()
    list.forEach((row, index) => {
      let choice = covers[(index + (offset[locale] || 0)) % covers.length]
      if (taken.has(choice)) {
        choice = covers.find((url) => !taken.has(url)) || choice
      }
      taken.add(choice)
      used.set(choice, (used.get(choice) || 0) + 1)
      if (choice !== row.cover_url) updates.push({ id: row.id, cover: choice })
    })
  }
  const max = Math.max(...used.values())
  console.log('max reuse across locales', max, 'updates', updates.length)
  if (!process.argv.includes('--apply')) process.exit(0)

  for (const item of updates) {
    await client.query(`update neolines.nl_articles set cover_url = $1 where id = $2`, [item.cover, item.id])
  }
  const check = await client.query(
    `select locale, cover_url, count(*)::int as n
     from neolines.nl_articles
     where cover_url like '/media/covers/%'
     group by locale, cover_url
     having count(*) > 1
     order by n desc`,
  )
  console.log('remaining same-locale duplicates', check.rows)
} finally {
  client.release()
  await pool.end()
}

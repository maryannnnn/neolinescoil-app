import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(dir, '../..')
const attachments = JSON.parse(fs.readFileSync(path.join(root, '.wp-source/inventory/attachments.json'), 'utf8'))
const files = new Map(attachments.map((item) => [Number(item.wpId), String(item.attachedFile || '').replace(/\\/g, '/')]))
const saved = JSON.parse(fs.readFileSync(path.join(dir, 'project-galleries.json'), 'utf8'))
const savedByWp = new Map(saved.map((item) => [Number(item.wpId), item.urls]))

function urlsFromIds(ids) {
  const urls = []
  for (const id of ids) {
    const file = files.get(Number(id))
    if (!file) continue
    const url = `/media/wp/${file}`
    const disk = path.join(root, 'public', url.slice(1).replace(/\//g, path.sep))
    if (fs.existsSync(disk) && !urls.includes(url)) urls.push(url)
  }
  return urls
}

function urlsFromHtml(html) {
  const ids = [...String(html || '').matchAll(/\[custom_gallery[^\]]*source="media:\s*([0-9,\s]+)/g)].flatMap((match) =>
    match[1].split(',').map((id) => Number(id.trim())).filter(Boolean),
  )
  return urlsFromIds(ids)
}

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
const client = await pool.connect()
try {
  await client.query('begin')
  let updated = 0
  for (const table of ['nl_cases', 'nl_articles']) {
    const rows = await client.query(
      `select id, wp_id, body_html from neolines.${table}
       where body_html like '%custom_gallery%' or wp_id = any($1::int[])`,
      [saved.map((item) => item.wpId)],
    )
    for (const row of rows.rows) {
      const fromHtml = urlsFromHtml(row.body_html)
      const urls = fromHtml.length ? fromHtml : savedByWp.get(Number(row.wp_id)) || []
      if (!urls.length) continue
      await client.query(`update neolines.${table} set album_urls = $1 where id = $2`, [JSON.stringify(urls), row.id])
      updated += 1
    }
  }

  const education = JSON.stringify([
    '/media/wp/2022/04/ad2ind.jpg',
    '/media/wp/2022/04/2_ad2ind.jpg',
    '/media/wp/2022/04/3_ad2ind.jpg',
    '/media/wp/2022/04/4_ad2ind.jpg',
    '/media/wp/2022/04/5_ad2ind.jpg',
    '/media/wp/2022/04/6_ad2ind.jpg',
  ])
  const edu = await client.query(
    `update neolines.nl_articles
     set album_urls = $1
     where (title ilike '%education to industry%' or path ilike '%education-to-industry%')
       and (album_urls is null or album_urls = '')
     returning path`,
    [education],
  )

  await client.query(
    `update neolines.nl_articles set cover_url = '/media/wp/2022/05/855824-1.jpg'
     where path ilike '%avenue-of-stars%' and cover_url like '/media/covers/%'`,
  )
  await client.query(
    `update neolines.nl_articles set cover_url = '/media/wp/2023/06/1-1.jpg'
     where path ilike '%woodcraft%' and cover_url like '/media/covers/%'`,
  )
  await client.query(
    `update neolines.nl_articles set cover_url = '/media/covers/cover-parts-market.jpg'
     where path ilike '%comparison-market%' and cover_url like '/media/covers/%'`,
  )
  await client.query(
    `update neolines.nl_articles set cover_url = '/media/covers/cover-site-plan.jpg'
     where path ilike '%architecture-of-a-manufacturing%' and cover_url like '/media/covers/%'`,
  )

  const check = await client.query(
    `select path, jsonb_array_length(album_urls::jsonb) as n
     from neolines.nl_cases
     where path in ('/education-to-industry/', '/creative-agency-avenue-of-stars/', '/production-company-made-by-laser/')`,
  )
  const left = await client.query(
    `select count(*)::int as n from neolines.nl_articles
     where path ilike '%/case-studies/%' and cover_url like '/media/covers/%'
       and path not ilike '%comparison-market%'
       and path not ilike '%architecture-of-a-manufacturing%'`,
  )
  await client.query('commit')
  console.log('albums updated', updated)
  console.log('education articles', edu.rows)
  console.log('sample', check.rows)
  console.log('generated covers still on other case studies', left.rows[0])
} catch (error) {
  await client.query('rollback')
  console.error(error.message)
  process.exitCode = 1
} finally {
  client.release()
  await pool.end()
}

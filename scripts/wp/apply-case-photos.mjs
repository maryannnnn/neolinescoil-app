import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.dirname(fileURLToPath(import.meta.url))
const manufacturingRoot = path.resolve(dir, '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })

const keep = /architecture-of-a-manufacturing|comparison-market|jeep|avtostart|childrens-sports|woodcraft|tunitsk|case-laser-made-ru/i
const rules = [
  [/aleks-sf/, 'jewelry'],
  [/alumatrix/, 'panels'],
  [/citytrans/, 'logistics'],
  [/club-bars|taekwondo/, 'taekwondo'],
  [/decor-trend/, 'decor'],
  [/didaktika/, 'school'],
  [/psycholog/, 'therapy'],
  [/elegant-bride|bridal/, 'bridal'],
  [/flower|ecorite/, 'flowers'],
  [/grosstek/, 'factory'],
  [/sofa/, 'sofas'],
  [/laser-made|lasermade/, 'laser'],
  [/law-solution|legal-agency/, 'law'],
  [/medical-instrument|medical-service/, 'medical'],
  [/massager/, 'massage'],
  [/miks/, 'plant'],
  [/msk-real|tverskaya/, 'realty'],
  [/pnevmomachta|pneumatic/, 'mast'],
  [/rainbow|fitness/, 'dance'],
  [/leasing|rosatom/, 'leasing'],
  [/siblux|laminated-timber/, 'timber'],
  [/stove|sauna|fireplace/, 'stove'],
  [/vostok|dental/, 'dental'],
  [/zoo-lunch|zoo/, 'pets'],
  [/avenue-of-stars/, 'party'],
]

function nextCover(pathValue) {
  if (keep.test(pathValue)) return null
  const found = rules.find(([pattern]) => pattern.test(pathValue))
  return found ? `/media/covers/cover-case-${found[1]}.jpg` : ''
}

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 1,
  connectionTimeoutMillis: 20000,
})
const client = await pool.connect()
try {
  await client.query('begin')
  const rows = await client.query(
    `select id, path, cover_url from neolines.nl_articles
     where path ilike '%/case-studies/%' and path not ilike '%__trashed%'`,
  )
  let changed = 0
  const unmatched = []
  for (const row of rows.rows) {
    const cover = nextCover(row.path)
    if (cover == null) continue
    if (!cover) {
      unmatched.push(row.path)
      continue
    }
    if (row.cover_url === cover) continue
    await client.query(`update neolines.nl_articles set cover_url = $1 where id = $2`, [cover, row.id])
    changed += 1
  }

  const canonical = '/he/case-studies/digital-services/organic-seo/he-creative-agency-avenue-of-stars/'
  const duplicates = [
    '/he/case-studies/digital-services/organic-seo/he-creative-agency-avenue-of-stars-6324/',
    '/he/case-studies/he-digital-services/organic-seo/creative-agency-avenue-of-stars/',
  ]
  const columns = await client.query(
    `select column_name from information_schema.columns
     where table_schema = 'neolines' and table_name = 'nl_redirects'`,
  )
  console.log('redirect columns', columns.rows.map((row) => row.column_name).join(','))
  for (const from of duplicates) {
    await client.query(
      `insert into neolines.nl_redirects ("from", "to", permanent)
       values ($1, $2, true)
       on conflict ("from") do update set "to" = excluded."to", permanent = true`,
      [from, canonical],
    )
  }
  const ids = await client.query(
    `select id from neolines.nl_articles where path = any($1::text[])`,
    [duplicates],
  )
  const children = await client.query(
    `select table_name from information_schema.tables
     where table_schema = 'neolines' and table_name like 'nl_articles\\_%'`,
  )
  for (const row of ids.rows) {
    for (const child of children.rows) {
      const parent = await client.query(
        `select 1 from information_schema.columns
         where table_schema = 'neolines' and table_name = $1 and column_name = '_parent_id'`,
        [child.table_name],
      )
      if (!parent.rowCount) continue
      await client.query(`delete from neolines."${child.table_name}" where _parent_id = $1`, [row.id])
    }
    await client.query(`delete from neolines.nl_articles where id = $1`, [row.id])
  }

  const kept = await client.query(
    `select path, cover_url from neolines.nl_articles
     where path ilike '%jeep%' or path ilike '%avtostart%' or path ilike '%woodcraft%'
        or path ilike '%architecture-of-a-manufacturing%' or path ilike '%comparison-market%'
        or path ilike '%case-laser-made-ru%'
     order by path`,
  )
  const tun = await client.query(
    `select path, cover_url from neolines.nl_cases where path ilike '%tunitsk%'`,
  )
  await client.query('commit')
  console.log('covers changed', changed)
  console.log('unmatched', unmatched)
  console.log('duplicates removed', ids.rows.length)
  console.log('kept', kept.rows)
  console.log('tunitsky', tun.rows)
} catch (error) {
  await client.query('rollback')
  console.error(error.message)
  process.exitCode = 1
} finally {
  client.release()
  await pool.end()
}

import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.dirname(fileURLToPath(import.meta.url))
const manufacturingRoot = path.resolve(dir, '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })

const albums = JSON.parse(fs.readFileSync(path.join(dir, 'albums.json'), 'utf8'))
const payload = JSON.stringify(albums.map((item) => ({ wp_id: item.wpId, album: JSON.stringify(item.urls) })))

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 1,
  connectionTimeoutMillis: 20000,
  statement_timeout: 60000,
})

console.log('connecting')
const client = await pool.connect()
console.log('connected')

try {
  await client.query('begin')
  for (const table of ['nl_cases', 'nl_articles', 'nl_pages', 'nl_services']) {
    await client.query(`alter table neolines.${table} add column if not exists album_urls text`)
    const result = await client.query(
      `update neolines.${table} as target
       set album_urls = data.album
       from jsonb_to_recordset($1::jsonb) as data(wp_id int, album text)
       where target.wp_id = data.wp_id`,
      [payload],
    )
    console.log(table, result.rowCount)
  }

  const articleCols = await client.query(
    `select column_name from information_schema.columns
     where table_schema = 'neolines' and table_name = 'nl_articles'`,
  )
  const caseCols = await client.query(
    `select column_name from information_schema.columns
     where table_schema = 'neolines' and table_name = 'nl_cases'`,
  )
  const articleSet = new Set(articleCols.rows.map((row) => row.column_name))
  const shared = caseCols.rows.map((row) => row.column_name).filter((name) => name !== 'id' && articleSet.has(name))
  const existing = await client.query(
    `select id, path, locale, wp_id from neolines.nl_articles
     where path ilike '%tunitski%' or wp_id in (7050, 7082, 7092)`,
  )
  console.log('articles', existing.rows)
  const childTables = await client.query(
    `select table_name from information_schema.tables
     where table_schema = 'neolines' and table_name like 'nl_articles\\_%'`,
  )

  for (const row of existing.rows) {
    const cols = shared.map((name) => `"${name}"`).join(', ')
    const selectCols = shared
      .map((name) =>
        name === 'locale' ? `"locale"::text::neolines.enum_nl_cases_locale` : `"${name}"`,
      )
      .join(', ')
    const inserted = await client.query(
      `insert into neolines.nl_cases (${cols})
       select ${selectCols} from neolines.nl_articles where id = $1
       returning id, path, locale`,
      [row.id],
    )
    const caseId = inserted.rows[0].id
    console.log('inserted case', inserted.rows[0])
    for (const child of childTables.rows) {
      const caseTable = child.table_name.replace('nl_articles_', 'nl_cases_')
      const exists = await client.query(
        `select 1 from information_schema.tables where table_schema = 'neolines' and table_name = $1`,
        [caseTable],
      )
      if (!exists.rowCount) continue
      const colRows = await client.query(
        `select column_name from information_schema.columns
         where table_schema = 'neolines' and table_name = $1 and column_name <> 'id'`,
        [child.table_name],
      )
      const names = colRows.rows.map((item) => item.column_name)
      if (!names.includes('_parent_id')) continue
      const insertList = names.map((name) => `"${name}"`).join(', ')
      const selectList = names.map((name) => (name === '_parent_id' ? '$2::integer' : `"${name}"`)).join(', ')
      await client.query(
        `insert into neolines."${caseTable}" (${insertList})
         select ${selectList} from neolines."${child.table_name}" where _parent_id = $1`,
        [row.id, caseId],
      )
      await client.query(`delete from neolines."${child.table_name}" where _parent_id = $1`, [row.id])
    }
    await client.query(`delete from neolines.nl_articles where id = $1`, [row.id])
  }

  const covers = await client.query(
    `select cover_url, count(*)::int as n
     from neolines.nl_articles
     where cover_url like '/media/covers/%'
     group by cover_url
     order by n desc`,
  )
  const families = await client.query(
    `select count(*)::int as articles,
            count(distinct regexp_replace(path, '^/(ru|he)', ''))::int as families
     from neolines.nl_articles
     where cover_url like '/media/covers/%'`,
  )
  const cases = await client.query(
    `select locale, count(*)::int as n from neolines.nl_cases group by locale order by locale`,
  )
  const sample = await client.query(
    `select path, locale, left(album_urls, 80) as album
     from neolines.nl_cases
     where path ilike '%tunitski%' or album_urls is not null
     order by path
     limit 12`,
  )
  await client.query('commit')
  console.log('families', families.rows[0])
  console.log('covers', covers.rows)
  console.log('cases', cases.rows)
  console.log('sample', sample.rows)
} catch (error) {
  await client.query('rollback')
  console.error(error.message)
  process.exitCode = 1
} finally {
  client.release()
  await pool.end()
}

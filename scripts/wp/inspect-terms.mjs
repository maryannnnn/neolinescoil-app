import fs from 'fs'
import { iterateInsertRows } from './parse-mysql-inserts.mjs'

const sql = fs.readFileSync(
  'C:\\Отец\\Backup\\neolines.co.il\\SQL\\01.12.2026\\neolinesco_YebaPqZpU83sTa.sql',
  'utf8',
)
const want = new Set([438, 440, 457, 459, 461, 463])
for (const row of iterateInsertRows(sql, 'wp_terms')) {
  if (want.has(Number(row[0]))) console.log('TERM', row[0], row[1], row[2])
}
for (const row of iterateInsertRows(sql, 'wp_term_taxonomy')) {
  if (want.has(Number(row[0])) || want.has(Number(row[1]))) {
    console.log('TAX', JSON.stringify({ ttid: row[0], termId: row[1], tax: row[2], count: row[5] }))
  }
}

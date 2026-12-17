import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const dumpPath =
  process.env.WP_SQL_DUMP ||
  'C:\\Отец\\Backup\\neolines.co.il\\SQL\\01.12.2026\\neolinesco_YebaPqZpU83sTa.sql'
const outDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../.wp-source/inventory')

const sql = fs.readFileSync(dumpPath, 'utf8')
const marker = "(73975, 'permalink-manager-uris', '"
const start = sql.indexOf(marker)
if (start < 0) {
  console.error('permalink-manager-uris not found')
  process.exit(1)
}
let i = start + marker.length
let raw = ''
while (i < sql.length) {
  if (sql[i] === '\\') {
    raw += sql[i + 1]
    i += 2
    continue
  }
  if (sql[i] === "'") break
  raw += sql[i]
  i += 1
}

const uris = {}
const re = /i:(\d+);s:\d+:"([^"]*)"/g
let match
while ((match = re.exec(raw))) {
  uris[match[1]] = match[2]
}

fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(path.join(outDir, 'permalinks.json'), JSON.stringify(uris, null, 2))
console.log('uris', Object.keys(uris).length)
console.log('sample', Object.entries(uris).slice(0, 8))

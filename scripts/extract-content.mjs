import fs from 'fs'
import path from 'path'

const srcPath =
  'C:/Отец/Мои Документы/Rabota/Личные/neolines.co.il/Next_React_Versel/Maket Design/neolines_next_js_architecture_prototype.tsx'
const src = fs.readFileSync(srcPath, 'utf8')
const start = src.indexOf('const CONTENT = {')
const end = src.indexOf('// ============================================================================\n// MAIN APPLICATION')
if (start < 0 || end < 0) {
  console.error('markers not found', start, end)
  process.exit(1)
}
let block = src.slice(start, end).trim()
if (!block.endsWith(';')) block += ';'
block = block.replace('const CONTENT = {', 'export const CONTENT = {')
const out = `import type { Locale } from './config'\n\n${block}\n\nexport type SiteContent = (typeof CONTENT)[Locale]\n`
const dest = path.resolve('src/i18n/content.ts')
fs.mkdirSync(path.dirname(dest), { recursive: true })
fs.writeFileSync(dest, out, 'utf8')
console.log('wrote', dest, fs.statSync(dest).size)

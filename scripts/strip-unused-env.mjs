import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const envPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.env')
const text = fs.readFileSync(envPath, 'utf8')
const next = text
  .split(/\r?\n/)
  .filter((line) => !line.startsWith('DATABASE_URI='))
  .join('\n')
  .replace(/\n{3,}/g, '\n\n')
fs.writeFileSync(envPath, next.endsWith('\n') ? next : `${next}\n`)
console.log('REMOVED_UNUSED_DATABASE_URI')

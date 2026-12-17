import fs from 'node:fs'
import readline from 'node:readline'

const file = 'C:/Отец/Backup/neolines.co.il/SQL/11.03.2026/neolinesco_YebaPqZpU83sTa.sql'
const patterns = [
  /GTM-[A-Z0-9]+/g,
  /AW-\d+/g,
  /G-[A-Z0-9]{6,}/g,
  /UA-\d+-\d+/g,
  /fbq\('\\''init'\\'', '\\''(\d+)'\\''/g,
  /ym\(\s*\d+/g,
  /mc\.yandex\.ru\/metrika\/tag\.js\?id=(\d+)/g,
  /metrika\/watch\/(\d+)/g,
]
const found = new Map()
const rl = readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity })
for await (const line of rl) {
  if (!/GTM-|AW-|gtag|yandex|metrika|fbq|UA-|googletagmanager/i.test(line)) continue
  for (const pattern of patterns) {
    pattern.lastIndex = 0
    let match
    while ((match = pattern.exec(line))) {
      const value = match[0]
      found.set(value, (found.get(value) || 0) + 1)
    }
  }
}
console.log([...found.entries()].sort((a, b) => b[1] - a[1]))

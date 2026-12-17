import fs from 'fs'
import path from 'path'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'

const require = createRequire(path.join(path.dirname(fileURLToPath(import.meta.url)), '../../package.json'))
const sharp = require('sharp')

const assets = 'C:/Users/arsen/.grok/agent-host-daemon/projects/c-Rabota-React-Neolines-Co-Il/assets'
const outDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public/media/covers')
fs.mkdirSync(outDir, { recursive: true })

const font = 'C:/Windows/Fonts/arialbd.ttf'
const black = await sharp({
  text: {
    text: 'neolines.co.il',
    fontfile: font,
    font: 'Arial',
    rgba: true,
    dpi: 150,
  },
}).png().toBuffer()
const label = await sharp(black).ensureAlpha().negate({ alpha: false }).png().toBuffer()
const meta = await sharp(label).metadata()
const padX = 16
const padY = 9
const barW = (meta.width || 220) + padX * 2
const barH = (meta.height || 36) + padY * 2
const bar = Buffer.from(
  `<svg width="${barW}" height="${barH}"><rect x="0" y="0" width="${barW}" height="${barH}" rx="8" fill="rgba(16,24,20,0.62)"/></svg>`,
)

const only = process.argv[2]
for (const file of fs.readdirSync(assets).filter((name) => name.startsWith('cover-') && name.endsWith('.jpg') && (!only || name.includes(only)))) {
  const left = 28
  const top = 900 - barH - 24
  await sharp(path.join(assets, file))
    .resize(1600, 900, { fit: 'cover', position: 'centre' })
    .composite([
      { input: bar, left, top },
      { input: label, left: left + padX, top: top + padY },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(outDir, file))
  console.log('wrote', file)
}

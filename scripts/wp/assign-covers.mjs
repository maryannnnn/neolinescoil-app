import fs from 'fs'
import path from 'path'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'

const dry = process.argv.includes('--dry')
const manufacturingRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../Manufactori')
const requireFromManufacturing = createRequire(path.join(manufacturingRoot, 'package.json'))
const pg = requireFromManufacturing('pg')
const { config } = requireFromManufacturing('dotenv')
config({ path: path.join(manufacturingRoot, '.env') })

const coverDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public/media/covers')
const variants = {
  seo: ['cover-seo.jpg', 'cover-seo-2.jpg', 'cover-seo-3.jpg'],
  web: ['cover-web.jpg', 'cover-web-2.jpg', 'cover-web-3.jpg'],
  ads: ['cover-ads.jpg', 'cover-ads-2.jpg', 'cover-ads-3.jpg'],
  shop: ['cover-shop.jpg', 'cover-shop-2.jpg', 'cover-shop-3.jpg'],
  analytics: ['cover-analytics.jpg', 'cover-analytics-2.jpg', 'cover-analytics-3.jpg'],
  content: ['cover-content.jpg', 'cover-content-2.jpg', 'cover-content-3.jpg'],
  social: ['cover-social.jpg'],
  factory: ['cover-factory.jpg'],
  metal: ['cover-metal.jpg'],
  furniture: ['cover-furniture.jpg'],
  clinic: ['cover-clinic.jpg'],
  enterprise: ['cover-enterprise.jpg'],
  news: ['cover-news.jpg'],
  consult: ['cover-consult.jpg'],
}
for (const files of Object.values(variants)) {
  for (const file of files) {
    if (!fs.existsSync(path.join(coverDir, file))) throw new Error('missing ' + file)
  }
}

const AI = /leonardo|gemini|generated|0dzS0|FRNw8|aleya_stars|\/2023\/05\/1\.jpg|image_\d{10,}|Kino_XL/i

function isCaseLike(table, rowPath, title) {
  if (table === 'nl_cases') return true
  const blob = `${rowPath} ${title}`
  if (rowPath.includes('/case-studies/')) return true
  if (/case-study|case-laser|\bкейс\b|case study/i.test(blob)) return true
  if (/we have developed|разработали|закончили проект|zakonchili/i.test(blob)) return true
  return false
}

function keepReal(table, rowPath, title, cover) {
  if (!cover) return false
  if (/image_case_lasermade|drtun_beauty|stoyka211/i.test(cover)) return true
  if (!isCaseLike(table, rowPath, title)) return false
  if (AI.test(cover)) return false
  return true
}

const RULES = [
  ['metal', /(\blaser\b|metal|метал|лазер|сталь|свар|aluminum|алюмин|מתכת|לייזר|пневм|pneumo|facade|фасад|composite panel|металлоконструк)/i],
  ['furniture', /(furniture|kitchen|мебел|кухн|woodcraft|wooden|sofa|диван|cabinet|timber|ריהוט|מטבח|עץ|интерьер|мебели)/i],
  ['clinic', /(clinic|dental|стомат|клиник|medical|медиц|massage|массаж|psycholog|психолог|психотерап|doctor|מרפאה|רפואי|שיניים|salon|салон|fitness|фитнес|taekwondo|bridal|bride)/i],
  ['shop', /(e-?commerce|woocommerce|shopify|marketplace|маркетплейс|магазин|\bshop\b|\bstore\b|חנות|merchant|\bamazon\b|flower|jeep)/i],
  ['ads', /(\bppc\b|google ads|facebook ads|instagram ads|linkedin ads|youtube ads|bing ads|\bads\b|реклам)/i],
  ['social', /(social media|\bsmm\b|соцсет|רשתות חברתיות)/i],
  ['content', /(content marketing|контент|copywrit|email marketing|branding|брендинг|תוכן)/i],
  ['analytics', /(analytics|аналитик|\baudit\b|аудит|keyword|семантик|competitor|conversion|אנליטיק)/i],
  ['web', /(web design|web development|web-design|wordpress|конструктор|online builders?|website builders?|mobile app|\bpwa\b|\bspas?\b|serverless|single page|progressive web|maintenance|עיצוב ופיתוח|разработк|automation tool|автоматизац)/i],
  ['enterprise', /(enterprise|корпоратив|comprehensive solution|комплексн|ארגוני|leasing|insurance|недвижим|real estate)/i],
  ['factory', /(manufactur|производ|завод|\bplant\b|industrial|цех|ייצור|מפעל|factory)/i],
  ['news', /(\/news\/|новост|חדשות|company-news)/i],
  ['consult', /(consult|консульт|\/faq\/|ייעוץ|cryptocurrenc|quantum|augmented reality|artificial intelligence|remote work|data protection)/i],
  ['seo', /(\bseo\b|продвижен|organic|קידום|search engine|алгоритм)/i],
]

function topicOf(rowPath, title) {
  const local = rowPath.replace(/^\/(ru|he)(?=\/)/, '')
  const blob = `${local} ${title}`
  const scores = {}
  const add = (key, n) => { scores[key] = (scores[key] || 0) + n }
  for (const [topic, re] of RULES) if (re.test(blob)) add(topic, 3)
  const boosts = [
    ['/pay-per-click', 'ads', 6],
    ['/ecommerce', 'shop', 6],
    ['/social-media', 'social', 6],
    ['/content-marketing', 'content', 6],
    ['/analytics-services', 'analytics', 6],
    ['/web-design', 'web', 6],
    ['/search-engine-optimization', 'seo', 6],
    ['/enterprise', 'enterprise', 6],
    ['/news/', 'news', 6],
    ['/manufacturing', 'factory', 6],
    ['metalla', 'metal', 6],
    ['kuxni', 'furniture', 6],
    ['furniture', 'furniture', 4],
    ['woodcraft', 'furniture', 6],
  ]
  for (const [needle, topic, n] of boosts) if (local.includes(needle)) add(topic, n)
  if (/manufactur|производ/i.test(blob)) add('factory', 4)
  if (/комплексн|comprehensive promotion|קידום מקיף|site skeleton|скелет сайта|анатом/i.test(blob)) add('seo', 4)
  if (/developer can|разработчик не/i.test(blob)) add('web', 4)
  if (local.startsWith('/company/')) add('consult', 4)
  if (local.includes('seo-and-marketing') || /top of google|топе google|בראש גוגל/i.test(blob)) add('seo', 4)
  if (local.includes('/search-engine-optimization-seo/')) add('seo', 3)
  let best = 'consult'
  let bestN = 0
  for (const [key, n] of Object.entries(scores)) if (n > bestN) { best = key; bestN = n }
  return best
}

function familyKey(rowPath) {
  return rowPath
    .replace(/^\/(ru|he)(?=\/)/, '')
    .replace(/-(ru|he)(?=\/|$)/g, '')
    .replace(/\/(ru|he)-/g, '/')
    .replace(/_ru(?=\/|$)/g, '')
}

function pickFile(topic, rowPath) {
  const files = variants[topic] || variants.seo
  let hash = 0
  const key = familyKey(rowPath)
  for (const char of key) hash = (hash * 33 + char.charCodeAt(0)) >>> 0
  return `/media/covers/${files[hash % files.length]}`
}

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false }, max: 1 })
const kept = []
const changed = []
for (const table of ['nl_cases', 'nl_articles', 'nl_services']) {
  const rows = await pool.query(`select id, locale::text as locale, title, path, coalesce(cover_url,'') as cover from neolines.${table}`)
  for (const row of rows.rows) {
    if (table !== 'nl_services' && keepReal(table, row.path || '', row.title || '', row.cover)) {
      kept.push(`${table}\t${row.path}\t${row.cover}`)
      continue
    }
    const topic = topicOf(row.path || '', row.title || '')
    const next = pickFile(topic, row.path || String(row.id))
    if (next === row.cover) continue
    changed.push({ table, id: row.id, topic, next, path: row.path, title: row.title })
  }
}

const byTopic = {}
for (const row of changed) byTopic[row.topic] = (byTopic[row.topic] || 0) + 1
console.log(JSON.stringify({ dry, kept: kept.length, changed: changed.length, byTopic }, null, 2))
console.log('\nKEPT')
for (const line of kept) console.log(line)
console.log('\nSAMPLE')
for (const row of changed) console.log(`${row.topic}\t${row.next}\t${row.title}\t${row.path}`)

if (!dry) {
  const client = await pool.connect()
  try {
    await client.query('begin')
    for (const row of changed) {
      await client.query(`update neolines.${row.table} set cover_url = $1 where id = $2`, [row.next, row.id])
    }
    await client.query('commit')
  } catch (error) {
    await client.query('rollback')
    throw error
  } finally {
    client.release()
  }
  console.log('updated', changed.length)
}
await pool.end()

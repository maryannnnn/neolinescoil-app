const home = await fetch('http://localhost:3000/en')
const html = await home.text()
const firstCase = html.match(/case-study-dr-serge-tunitski-en/)
const kept = html.includes('cover-site-plan.jpg') && html.includes('cover-parts-market.jpg')
const party = html.includes('cover-case-party.jpg') || html.includes('cover-case-jewelry.jpg')
console.log('home', home.status, 'tunitsky', Boolean(firstCase), 'kept covers', kept, 'new cover present', party)

const dup = await fetch('http://localhost:3000/he/case-studies/digital-services/organic-seo/he-creative-agency-avenue-of-stars-6324/', { redirect: 'manual' })
console.log('duplicate', dup.status, dup.headers.get('location'))

const page = await fetch('http://localhost:3000/education-to-industry/')
const body = await page.text()
console.log('schema', body.includes('BreadcrumbList'), 'faq or article', body.includes('"@type":"Article"') || body.includes('CreativeWork'))

const robots = await fetch('http://localhost:3000/robots.txt')
console.log('robots', robots.status, (await robots.text()).split('\n').slice(0, 12).join(' | '))
const llms = await fetch('http://localhost:3000/llms.txt')
console.log('llms', llms.status)

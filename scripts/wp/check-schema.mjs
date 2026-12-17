const pages = [
  'http://localhost:3000/topics/seo/case-study-dr-serge-tunitski-en',
  'http://localhost:3000/ai-visibility',
  'http://localhost:3000/sitemap.xml',
]
for (const url of pages) {
  const response = await fetch(url)
  const text = await response.text()
  const types = [...text.matchAll(/"@type":"([^"]+)"/g)].map((match) => match[1])
  console.log(response.status, url.replace('http://localhost:3000', ''), [...new Set(types)].join(', ') || text.slice(0, 180).replace(/\s+/g, ' '))
}

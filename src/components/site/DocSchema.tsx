import type { Locale } from '@/i18n/config'

type Doc = {
  title?: string | null
  path?: string | null
  excerpt?: string | null
  summary?: string | null
  coverUrl?: string | null
  publishedAt?: string | null
  updatedAt?: string | null
  faqHtml?: string | null
  seo?: { metaDescription?: string | null; h1?: string | null } | null
}

const LANG: Record<Locale, string> = { en: 'en', ru: 'ru', he: 'he' }

function plain(value?: string | null) {
  return (value || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

function faqQuestions(html?: string | null) {
  if (!html) return []
  const chunks = html.split(/<h[23][^>]*>/i).slice(1)
  return chunks
    .map((chunk) => {
      const [namePart, ...rest] = chunk.split(/<\/h[23]>/i)
      const name = plain(namePart)
      const text = plain(rest.join(' ')).slice(0, 500)
      if (!name || !text) return null
      return {
        '@type': 'Question',
        name,
        acceptedAnswer: { '@type': 'Answer', text },
      }
    })
    .filter((item) => item)
    .slice(0, 8)
}

export function DocSchema({
  locale,
  collection,
  doc,
}: {
  locale: Locale
  collection: string
  doc: Doc
}) {
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://neolines.co.il'
  const path = doc.path || '/'
  const url = `${site}${path}`
  const description = plain(doc.seo?.metaDescription || doc.excerpt || doc.summary || '')
  const image = doc.coverUrl ? `${site}${doc.coverUrl}` : undefined
  const type = collection === 'services' ? 'Service' : collection === 'pages' ? 'WebPage' : 'Article'
  const crumbs = path.split('/').filter(Boolean)
  const graph: Record<string, unknown>[] = [
    {
      '@type': type,
      '@id': `${url}#content`,
      headline: doc.seo?.h1 || doc.title,
      name: doc.title,
      description: description || undefined,
      image,
      inLanguage: LANG[locale],
      url,
      mainEntityOfPage: url,
      datePublished: doc.publishedAt || undefined,
      dateModified: doc.updatedAt || doc.publishedAt || undefined,
      author: { '@id': `${site}/#organization` },
      publisher: { '@id': `${site}/#organization` },
      isPartOf: { '@id': `${site}/#website` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Neolines', item: locale === 'en' ? `${site}/` : `${site}/${locale}/` },
        ...crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 2,
          name: decodeURIComponent(crumb).replace(/-/g, ' '),
          item: `${site}/${crumbs.slice(0, index + 1).join('/')}/`,
        })),
      ],
    },
  ]
  const questions = faqQuestions(doc.faqHtml)
  if (questions.length) {
    graph.push({ '@type': 'FAQPage', mainEntity: questions, inLanguage: LANG[locale], url })
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
    />
  )
}

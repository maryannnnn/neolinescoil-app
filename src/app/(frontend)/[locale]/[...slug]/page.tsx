import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'

import { ArticleCatalog } from '@/components/site/ArticleCatalog'
import { CmsDocument } from '@/components/site/CmsDocument'
import { ContentIndex } from '@/components/site/ContentIndex'
import { isLocale, type Locale } from '@/i18n/config'
import { archiveKicker, categoryStem, isCardListing, loadArchive, listUnder, sectionLabel } from '@/lib/archives'
import { findArticleCategory, isMediaCatalog, type ArticleFilters } from '@/lib/article-catalog'
import { findContentByPath, findRedirect, normalizePublicPath, requestPath } from '@/lib/cms'
import { legacyRedirect } from '@/lib/legacy-redirects'
import { DocSchema } from '@/components/site/DocSchema'
import { yoastPlain } from '@/lib/sanitize-html'
import Link from 'next/link'

const KICKER: Record<string, Record<Locale, string>> = {
  services: { en: 'Services', ru: 'Услуги', he: 'שירותים' },
  cases: { en: 'Projects', ru: 'Кейсы', he: 'פרויקטים' },
  articles: { en: 'Insights', ru: 'Экспертиза', he: 'מאמרים' },
  pages: { en: 'Page', ru: 'Страница', he: 'עמוד' },
}

type Props = {
  params: Promise<{ locale: string; slug: string[] }>
  searchParams: Promise<{ page?: string; category?: string; sub?: string; tag?: string; type?: string }>
}

function catalogFilters(search: { page?: string; category?: string; sub?: string; tag?: string; type?: string }): ArticleFilters {
  return {
    category: search.category || undefined,
    sub: search.sub || undefined,
    tag: search.tag || undefined,
    type: search.type || undefined,
    page: pageNumber(search.page),
  }
}

function pageNumber(value?: string) {
  const page = Number(value)
  return Number.isFinite(page) && page > 0 ? page : 1
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const search = await searchParams
  if (!isLocale(locale)) return {}
  const path = requestPath(locale, slug)
  if (normalizePublicPath(path) === '/contact-us/') {
    return { title: 'Contact', alternates: { canonical: '/company/contact/' } }
  }
  const found = await findContentByPath(locale, path).catch(() => null)
  if (!found) {
    if (isHubListing(path)) {
      const title = archiveKicker(locale, hubMode(path) === 'areas' ? 'case-studies' : 'media')
      return {
        title,
        alternates: { canonical: path },
        robots: { index: true, follow: true },
      }
    }
    const stem = categoryStem(locale, path)
    if (!stem) return {}
    const archive = await loadArchive(locale, stem).catch(() => null)
    if (!archive) return {}
    const articleCategory = path.includes('/category/') ? await findArticleCategory(locale, stem.split('/').filter(Boolean).pop() || '').catch(() => null) : null
    const title = articleCategory?.category.metaTitle || archive.metaTitle
    const description = articleCategory?.category.metaDescription || archive.metaDescription
    const empty = articleCategory ? articleCategory.posts.length === 0 : archive.items.length === 0
    const page = pageNumber(search.page)
    const canonical = page > 1 ? `${path}?page=${page}` : path
    return {
      title,
      description,
      alternates: { canonical },
      openGraph: {
        title,
        description,
        type: 'website',
        images: articleCategory?.category.imageUrl ? [articleCategory.category.imageUrl] : undefined,
      },
      robots: empty ? { index: false, follow: true } : { index: true, follow: true },
    }
  }
  const seo = found.doc.seo
  const blurb = found.doc as { excerpt?: string | null; summary?: string | null; coverUrl?: string | null }
  const title = yoastPlain(seo?.metaTitle || '') || found.doc.title
  const description = yoastPlain(seo?.metaDescription || '') || blurb.excerpt || blurb.summary || undefined
  const canonical = seo?.canonical || path
  const cover = typeof blurb.coverUrl === 'string' ? blurb.coverUrl : undefined
  const blocked = typeof seo?.robots === 'string' && /noindex/i.test(seo.robots)
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type: 'article',
      url: canonical,
      images: cover ? [cover] : undefined,
    },
    robots: blocked ? { index: false, follow: true } : { index: true, follow: true },
  }
}

export default async function CmsCatchAllPage({ params, searchParams }: Props) {
  const { locale, slug } = await params
  const search = await searchParams
  const page = pageNumber(search.page)
  const filters = catalogFilters(search)
  if (!isLocale(locale)) notFound()
  const path = requestPath(locale, slug)
  const legacy = legacyRedirect(path)
  if (legacy) permanentRedirect(legacy)
  const found = await findContentByPath(locale, path).catch(() => null)
  if (!found) {
    const target = (await findRedirect(path).catch(() => null)) || legacyRedirect(path)
    if (target && target !== path) permanentRedirect(target)
  }
  if (found) {
    const related = await listUnder(locale, String(found.doc.path || path)).catch(() => [])
    const catalog = isCardListing(path) && related.length > 0
    const offers =
      found.collection === 'articles' ||
      found.collection === 'cases' ||
      found.collection === 'services' ||
      isOfferPage(String(found.doc.path || path))
    return (
      <>
        <DocSchema locale={locale} collection={found.collection} doc={found.doc} />
        <CmsDocument
          locale={locale}
          doc={found.doc}
          kicker={
            String(found.doc.path || path).includes('/ai-visibility')
              ? 'AI Visibility'
              : KICKER[found.collection][locale]
          }
          offers={offers}
          topics={found.collection === 'articles'}
          related={!catalog && related.length ? { title: sectionLabel(locale), items: related, path, page } : undefined}
        />
        {isMediaCatalog(path) ? (
          <ArticleCatalog locale={locale} path={path} filters={filters} />
        ) : catalog ? (
          <ContentIndex
            locale={locale}
            title={sectionLabel(locale)}
            items={related}
            path={path}
            page={page}
            filterMode={hubMode(path)}
            level="h2"
          />
        ) : null}
      </>
    )
  }
  const stem = categoryStem(locale, path)
  if (!stem) notFound()
  if (isMediaCatalog(path)) {
    return (
      <>
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">{archiveKicker(locale, 'media')}</h1>
        </div>
        <ArticleCatalog locale={locale} path={path} filters={filters} />
      </>
    )
  }
  const archive = await loadArchive(locale, stem).catch(() => null)
  if (!archive) notFound()
  const articleCategory = path.includes('/category/')
    ? await findArticleCategory(locale, stem.split('/').filter(Boolean).pop() || '').catch(() => null)
    : null
  if (articleCategory?.posts.length) {
    const seen = new Set(archive.items.map((item) => item.path))
    for (const post of articleCategory.posts) {
      if (seen.has(post.path)) continue
      seen.add(post.path)
      archive.items.push(post)
    }
  }
  if (!archive.items.length) notFound()
  const totalPages = Math.max(1, Math.ceil(archive.items.length / 18) || 1)
  if (page > totalPages) notFound()
  const hub = isHubListing(path) ? hubMode(path) : undefined
  const heading = hub
    ? archiveKicker(locale, hub === 'areas' ? 'case-studies' : 'media')
    : articleCategory?.category.longTitle || archive.title
  const summary = articleCategory?.category.summary || archive.summary
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://neolines.co.il'
  const listed = archive.items.slice(0, 12).map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.title,
    url: `${site}${item.path}`,
  }))
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: heading,
    description: articleCategory?.category.description || articleCategory?.category.metaDescription || summary,
    url: `${site}${path}`,
    mainEntity: { '@type': 'ItemList', itemListElement: listed },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {!hub && path.includes('/category/') ? (
        <nav className="relative z-10 mx-auto max-w-7xl px-4 pt-10 text-sm text-slate-400 sm:px-6 lg:px-8" aria-label="Breadcrumb">
          <Link href={`/${locale}`} className="hover:text-white">Neolines</Link>
          <span className="px-2">/</span>
          <Link href={`/${locale}/media`} className="hover:text-white">
            {archiveKicker(locale, 'media')}
          </Link>
          {articleCategory?.parent ? (
            <>
              <span className="px-2">/</span>
              <Link href={articleCategory.parent.href} className="hover:text-white">{articleCategory.parent.name}</Link>
            </>
          ) : null}
          <span className="px-2">/</span>
          <span className="text-slate-200">{articleCategory?.category.name || heading}</span>
        </nav>
      ) : null}
      {!hub && articleCategory?.category.imageUrl ? (
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <img src={articleCategory.category.imageUrl} alt={articleCategory.category.name} className="max-h-72 w-full rounded-2xl object-cover" />
        </div>
      ) : null}
      {!hub && articleCategory?.category.children.length ? (
        <div className="relative z-10 mx-auto flex max-w-7xl flex-wrap gap-2 px-4 pt-6 sm:px-6 lg:px-8">
          {articleCategory.category.children.map((child) => (
            <Link
              key={child.slug}
              href={`/${locale}/category/${child.slug}`}
              className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200"
            >
              {child.name}
            </Link>
          ))}
        </div>
      ) : null}
      <ContentIndex
        locale={locale}
        kicker={hub ? undefined : archiveKicker(locale, archive.kind === 'cases' ? 'case-studies' : 'media')}
        title={heading}
        summary={hub ? undefined : summary}
        items={archive.items}
        path={path}
        page={page}
        filterMode={hub}
      />
      {!hub && articleCategory?.category.description ? (
        <section className="relative z-10 mx-auto max-w-3xl px-4 pb-20 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-400">
            {locale === 'ru' ? 'О рубрике' : locale === 'he' ? 'על המדור' : 'About this category'}
          </p>
          <div className="mt-4 space-y-4 text-base leading-8 text-slate-300">
            {categoryParagraphs(articleCategory.category.description).map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}

function categoryParagraphs(text: string) {
  const blocks = text.split(/\n{2,}/).map((part) => part.trim()).filter(Boolean)
  if (blocks.length > 1) return blocks
  const sentences = text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?…])\s+/).filter(Boolean)
  if (sentences.length < 3) return [text.trim()]
  const size = Math.ceil(sentences.length / 3)
  return [0, 1, 2]
    .map((index) => sentences.slice(index * size, index * size + size).join(' '))
    .filter(Boolean)
}

function isOfferPage(path: string) {
  const normalized = path.endsWith('/') ? path : `${path}/`
  return (
    normalized === '/company/about/' ||
    normalized === '/company/contact/' ||
    normalized === '/ru/company/ru-about/' ||
    normalized === '/ru/company/contact-ru/' ||
    normalized === '/he/company/he-about/' ||
    normalized === '/he/company/contact-he/'
  )
}

function isHubListing(path: string) {
  return Boolean(hubMode(path)) && !path.includes('/category/')
}

function hubMode(path: string): 'areas' | 'topics' | undefined {
  const local = path.replace(/^\/(ru|he)(?=\/)/, '') || '/'
  if (local === '/case-studies/' || local.endsWith('/case-studies/')) return 'areas'
  if (local === '/media/' || local === '/media-ru/' || local === '/media-he/' || local.startsWith('/topics/')) return 'topics'
  return undefined
}

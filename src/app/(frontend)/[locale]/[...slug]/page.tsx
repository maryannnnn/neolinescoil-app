import type { Metadata } from 'next'
import { notFound, permanentRedirect, redirect } from 'next/navigation'

import { CmsDocument } from '@/components/site/CmsDocument'
import { ContentIndex } from '@/components/site/ContentIndex'
import { isLocale, type Locale } from '@/i18n/config'
import { archiveKicker, categoryStem, isCardListing, loadArchive, listUnder, sectionLabel } from '@/lib/archives'
import { findContentByPath, findRedirect, normalizePublicPath, requestPath } from '@/lib/cms'
import { DocSchema } from '@/components/site/DocSchema'
import { yoastPlain } from '@/lib/sanitize-html'

const KICKER: Record<string, Record<Locale, string>> = {
  services: { en: 'Services', ru: 'Услуги', he: 'שירותים' },
  cases: { en: 'Projects', ru: 'Кейсы', he: 'פרויקטים' },
  articles: { en: 'Insights', ru: 'Экспертиза', he: 'מאמרים' },
  pages: { en: 'Page', ru: 'Страница', he: 'עמוד' },
}

type Props = {
  params: Promise<{ locale: string; slug: string[] }>
  searchParams: Promise<{ page?: string }>
}

function pageNumber(value?: string) {
  const page = Number(value)
  return Number.isFinite(page) && page > 0 ? page : 1
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const path = requestPath(locale, slug)
  if (normalizePublicPath(path) === '/contact-us/') {
    return { title: 'Contact', alternates: { canonical: '/company/contact/' } }
  }
  const found = await findContentByPath(locale, path).catch(() => null)
  if (!found) {
    const stem = categoryStem(locale, path)
    if (!stem) return {}
    const archive = await loadArchive(locale, stem).catch(() => null)
    if (!archive) return {}
    return {
      title: archive.title,
      alternates: { canonical: path },
      openGraph: { title: archive.title, type: 'website' },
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
  const page = pageNumber((await searchParams).page)
  if (!isLocale(locale)) notFound()
  const path = requestPath(locale, slug)
  if (normalizePublicPath(path) === '/contact-us/') redirect('/company/contact/')
  const found = await findContentByPath(locale, path).catch(() => null)
  if (!found) {
    const target = await findRedirect(path).catch(() => null)
    if (target && target !== path) permanentRedirect(target)
  }
  if (found) {
    const related = await listUnder(locale, String(found.doc.path || path)).catch(() => [])
    const catalog = isCardListing(path) && related.length > 0
    const offers = found.collection === 'articles' || found.collection === 'cases'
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
          related={!catalog && related.length ? { title: sectionLabel(locale), items: related, path, page } : undefined}
        />
        {catalog ? (
          <ContentIndex
            locale={locale}
            title={sectionLabel(locale)}
            items={related}
            path={path}
            page={page}
          />
        ) : null}
      </>
    )
  }
  const stem = categoryStem(locale, path)
  if (!stem) notFound()
  const archive = await loadArchive(locale, stem).catch(() => null)
  if (!archive) notFound()
  return (
    <ContentIndex
      locale={locale}
      kicker={archiveKicker(locale, stem)}
      title={archive.title}
      items={archive.items}
      path={path}
      page={page}
    />
  )
}

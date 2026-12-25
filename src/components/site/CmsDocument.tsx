import Link from 'next/link'

import { AiVisibilityAlbums } from '@/components/site/AiVisibilityAlbums'
import { CmsHtml } from '@/components/site/CmsHtml'
import { PhotoAlbum } from '@/components/site/PhotoAlbum'
import { ContentIndex } from '@/components/site/ContentIndex'
import { FaqComments } from '@/components/site/FaqComments'
import { OfferBand, splitArticleHtml } from '@/components/site/OfferBand'
import type { ArchiveItem } from '@/lib/archives'
import { extractH1, sanitizeWpHtml } from '@/lib/sanitize-html'
import type { Locale } from '@/i18n/config'
import { categoryHref, displayCategories, readCategories } from '@/lib/category-public'
import { isJeepPartCase } from '@/lib/jeepart-ai-visibility'

type Doc = {
  title?: string | null
  path?: string | null
  bodyHtml?: string | null
  excerpt?: string | null
  summary?: string | null
  seo?: { h1?: string | null } | null
  faqTitle?: string | null
  faqHtml?: string | null
  commentsTitle?: string | null
  commentsCode?: string | null
  comments?: { author?: string | null; bodyHtml?: string | null }[] | null
  coverUrl?: string | null
  albumUrls?: string | null
  categories?: unknown
}

const ALBUM_LABEL: Record<Locale, string> = {
  en: 'Photo album',
  ru: 'Фотоальбом',
  he: 'אלבום תמונות',
}

const GALLERY_HEADING = /<h2[^>]*>[^<]*(?:Project Gallery|Галерея проекта|גלריה)[^<]*<\/h2>/i

function splitGallery(html: string) {
  const match = html.match(GALLERY_HEADING)
  if (!match || match.index == null) return null
  const end = match.index + match[0].length
  return { before: html.slice(0, end), after: html.slice(end) }
}

function albumImages(raw?: string | null) {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((url): url is string => typeof url === 'string' && url.startsWith('/media/'))
  } catch {
    return []
  }
}

export function CmsDocument({
  locale,
  doc,
  kicker,
  offers = false,
  topics = false,
  related,
}: {
  locale: Locale
  doc: Doc
  kicker: string
  offers?: boolean
  topics?: boolean
  related?: { title: string; items: ArchiveItem[]; path?: string; page?: number }
}) {
  const html = doc.bodyHtml || ''
  const h1 = doc.seo?.h1 || extractH1(html, doc.title || '')
  const categories = offers ? displayCategories(readCategories(doc.categories), topics ? 5 : 8) : []
  const topicLabel = { en: 'Topics', ru: 'Темы', he: 'נושאים' }[locale]
  const intro = sanitizeWpHtml(doc.excerpt || doc.summary || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  const article = offers ? splitArticleHtml(html) : { before: html, after: '' }
  const album = albumImages(doc.albumUrls)
  const beforeGallery = splitGallery(article.before)
  const afterGallery = beforeGallery ? null : splitGallery(article.after)

  return (
    <main className="relative z-10 mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-400">{kicker}</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">{h1}</h1>
      {categories.length ? (
        topics ? (
          <nav className="mt-6" aria-label={topicLabel}>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400">{topicLabel}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {categories.map((category, index) => (
                <Link
                  key={category.slug}
                  href={`/${locale}/category/${category.slug}`}
                  className={
                    index === 0
                      ? 'rounded-full bg-emerald-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 shadow-sm transition hover:bg-emerald-300'
                      : 'rounded-full border border-current/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-emerald-400/60 hover:text-white'
                  }
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </nav>
        ) : (
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={categoryHref(locale, category.slug)}
                className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-emerald-400/50 hover:text-white"
              >
                {category.name}
              </Link>
            ))}
          </div>
        )
      ) : null}
      {doc.coverUrl ? (
        <img src={doc.coverUrl} alt="" className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover" />
      ) : null}
      {offers ? <OfferBand locale={locale} kind="audit" pageTitle={h1} /> : null}
      {intro ? <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{intro}</p> : null}
      {album.length && !beforeGallery && !afterGallery ? (
        <section className="mt-10">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
            {ALBUM_LABEL[locale]}
          </h2>
          <PhotoAlbum urls={album} />
        </section>
      ) : null}
      {beforeGallery ? (
        <>
          <CmsHtml html={beforeGallery.before} className="cms-content mt-10 max-w-none text-slate-200" />
          {album.length ? <PhotoAlbum urls={album} /> : null}
          <CmsHtml html={beforeGallery.after} className="cms-content max-w-none text-slate-200" />
        </>
      ) : (
        <CmsHtml html={article.before} className="cms-content mt-10 max-w-none text-slate-200" />
      )}
      {offers && article.after ? <OfferBand locale={locale} kind="question" pageTitle={h1} /> : null}
      {afterGallery ? (
        <>
          <CmsHtml html={afterGallery.before} className="cms-content max-w-none text-slate-200" />
          {album.length ? <PhotoAlbum urls={album} /> : null}
          <CmsHtml html={afterGallery.after} className="cms-content max-w-none text-slate-200" />
        </>
      ) : article.after ? (
        <CmsHtml html={article.after} className="cms-content max-w-none text-slate-200" />
      ) : null}
      {offers ? <OfferBand locale={locale} kind="task" pageTitle={h1} /> : null}
      {isJeepPartCase(locale, doc.path) ? <AiVisibilityAlbums locale={locale} /> : null}
      <FaqComments
        faqTitle={doc.faqTitle}
        faqHtml={doc.faqHtml}
        commentsTitle={doc.commentsTitle}
        commentsCode={doc.commentsCode}
        comments={doc.comments}
      />
      {related?.items.length ? (
        <ContentIndex
          nested
          locale={locale}
          title={related.title}
          items={related.items}
          path={related.path}
          page={related.page}
        />
      ) : null}
      <p className="mt-12 font-mono text-xs text-slate-500">
        <Link href={locale === 'en' ? '/' : `/${locale}`} className="hover:text-emerald-300">
          ← Neolines
        </Link>
        {doc.path ? <span className="ms-3" dir="ltr">{doc.path}</span> : null}
      </p>
    </main>
  )
}

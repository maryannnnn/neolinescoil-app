import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CardGrid } from '@/components/site/CategoryBrowser'
import type { Locale } from '@/i18n/config'
import { ARCHIVE_PAGE_SIZE, pageOf } from '@/lib/archive-view'
import {
  catalogHref,
  filterArticles,
  listPublishedArticles,
  visibleArticleCategories,
  type ArticleFilters,
} from '@/lib/article-catalog'
function localHref(locale: Locale, path: string) {
  return path.startsWith(`/${locale}`) ? path : `/${locale}${path}`
}

const copy = {
  en: {
    categories: 'Article categories',
    articles: 'Articles',
    all: 'All articles',
    reset: 'Reset filters',
    tags: 'Tags',
    types: 'Publication type',
    prev: 'Previous',
    next: 'Next',
    page: (page: number, total: number) => `Page ${page} of ${total}`,
    count: (count: number) => (count === 1 ? '1 article' : `${count} articles`),
    empty: 'No published articles match these filters.',
  },
  ru: {
    categories: 'Категории статей',
    articles: 'Статьи',
    all: 'Все статьи',
    reset: 'Сбросить фильтры',
    tags: 'Теги',
    types: 'Тип публикации',
    prev: 'Назад',
    next: 'Дальше',
    page: (page: number, total: number) => `Страница ${page} из ${total}`,
    count: (count: number) => `${count} статей`,
    empty: 'По этим фильтрам опубликованных статей нет.',
  },
  he: {
    categories: 'קטגוריות מאמרים',
    articles: 'מאמרים',
    all: 'כל המאמרים',
    reset: 'איפוס מסננים',
    tags: 'תגיות',
    types: 'סוג פרסום',
    prev: 'הקודם',
    next: 'הבא',
    page: (page: number, total: number) => `עמוד ${page} מתוך ${total}`,
    count: (count: number) => `${count} מאמרים`,
    empty: 'אין מאמרים שפורסמו לפי המסננים האלה.',
  },
}

const typeLabel: Record<Locale, Record<string, string>> = {
  en: { article: 'Article', news: 'News', research: 'Research', guide: 'Guide' },
  ru: { article: 'Статья', news: 'Новость', research: 'Исследование', guide: 'Руководство' },
  he: { article: 'מאמר', news: 'חדשות', research: 'מחקר', guide: 'מדריך' },
}

function chip(active: boolean) {
  return `rounded-full px-4 py-2 text-xs font-semibold transition ${
    active
      ? 'bg-white text-slate-950 shadow-md'
      : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
  }`
}

export async function ArticleCatalog({
  locale,
  path,
  filters,
}: {
  locale: Locale
  path: string
  filters: ArticleFilters
}) {
  const text = copy[locale]
  const catalogPath = localHref(locale, path)
  const [articles, categories] = await Promise.all([listPublishedArticles(locale), visibleArticleCategories(locale)])
  const filtered = filterArticles(articles, categories, filters)
  const totalPages = Math.max(1, Math.ceil(filtered.length / ARCHIVE_PAGE_SIZE) || 1)
  if (filters.page > totalPages) notFound()
  const view = pageOf(filtered, filters.page)
  const activeParent = categories.find((category) => {
    if (!filters.category) return false
    try {
      return category.slug === filters.category || decodeURIComponent(category.slug) === decodeURIComponent(filters.category)
    } catch {
      return category.slug === filters.category
    }
  })
  const tags = [...new Map(articles.flatMap((article) => article.tags || []).map((tag) => [tag.slug, tag])).values()]
  const types = [...new Set(articles.map((article) => article.publicationType).filter((value): value is string => Boolean(value)))]
  const filteredActive = Boolean(filters.category || filters.sub || filters.tag || filters.type)

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      {categories.length ? (
        <div className="pt-4">
          <h2 className="text-2xl font-bold tracking-tight text-white">{text.categories}</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={localHref(locale, `/category/${category.slug}`)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F19] transition hover:-translate-y-1 hover:border-emerald-400/40"
              >
                {category.imageUrl ? (
                  <img src={category.imageUrl} alt={category.name} className="aspect-[16/10] w-full object-cover" />
                ) : (
                  <div className="aspect-[16/10] w-full bg-[radial-gradient(circle_at_top,rgba(52,211,153,0.18),transparent_55%),rgba(255,255,255,0.03)]" />
                )}
                <span className="flex flex-1 flex-col p-5">
                  <span className="text-lg font-semibold text-white group-hover:text-emerald-300">{category.name}</span>
                  {category.summary ? <span className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">{category.summary}</span> : null}
                  <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-300">{text.count(category.count)}</span>
                  {category.children.length ? (
                    <span className="mt-3 text-sm leading-6 text-slate-400">
                      {category.children.map((child) => child.name).join(' · ')}
                    </span>
                  ) : null}
                </span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-14">
        <h2 className="text-2xl font-bold tracking-tight text-white">{text.articles}</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href={catalogHref(catalogPath, { page: 1 })} className={chip(!filteredActive)}>
            {text.all}
          </Link>
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={catalogHref(catalogPath, { category: category.slug, page: 1 })}
              className={chip(Boolean(activeParent && activeParent.slug === category.slug && !filters.sub))}
            >
              {category.name}
            </Link>
          ))}
        </div>
        {activeParent?.children.length ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {activeParent.children.map((child) => (
              <Link
                key={child.slug}
                href={catalogHref(catalogPath, { category: activeParent.slug, sub: child.slug, page: 1 })}
                className={chip(filters.sub === child.slug)}
              >
                {child.name}
              </Link>
            ))}
          </div>
        ) : null}
        {tags.length ? (
          <div className="mt-4 flex flex-wrap gap-2" aria-label={text.tags}>
            {tags.map((tag) => (
              <Link key={tag.slug} href={catalogHref(catalogPath, { ...filters, tag: tag.slug, page: 1 })} className={chip(filters.tag === tag.slug)}>
                {tag.name}
              </Link>
            ))}
          </div>
        ) : null}
        {types.length ? (
          <div className="mt-4 flex flex-wrap gap-2" aria-label={text.types}>
            {types.map((type) => (
              <Link key={type} href={catalogHref(catalogPath, { ...filters, type, page: 1 })} className={chip(filters.type === type)}>
                {typeLabel[locale][type] || type}
              </Link>
            ))}
          </div>
        ) : null}
        {filteredActive ? (
          <p className="mt-4">
            <Link href={catalogPath} className="text-sm font-semibold text-emerald-300 hover:text-white">
              {text.reset}
            </Link>
          </p>
        ) : null}
        {view.items.length ? <CardGrid locale={locale} items={view.items} /> : <p className="mt-8 text-slate-400">{text.empty}</p>}
        {view.totalPages > 1 ? (
          <nav className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm" aria-label={text.page(view.current, view.totalPages)}>
            {view.current > 1 ? (
              <Link href={catalogHref(catalogPath, filters, view.current - 1)} className="rounded-lg border border-white/10 px-4 py-2 text-white hover:border-emerald-400/40">
                {text.prev}
              </Link>
            ) : (
              <span />
            )}
            <span className="font-mono text-xs text-slate-400">{text.page(view.current, view.totalPages)}</span>
            {view.current < view.totalPages ? (
              <Link href={catalogHref(catalogPath, filters, view.current + 1)} className="rounded-lg border border-white/10 px-4 py-2 text-white hover:border-emerald-400/40">
                {text.next}
              </Link>
            ) : (
              <span />
            )}
          </nav>
        ) : null}
      </div>
    </section>
  )
}

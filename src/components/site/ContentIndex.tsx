import Link from 'next/link'

import { CardGrid, CategoryBrowser } from '@/components/site/CategoryBrowser'
import type { Locale } from '@/i18n/config'
import { categoryFilters, type PublicCategory } from '@/lib/category-public'
import { emptyArchiveLabel, pageOf, type ArchiveItem } from '@/lib/archives'

const pagerLabel = {
  en: { prev: 'Previous', next: 'Next', status: (page: number, total: number) => `Page ${page} of ${total}` },
  ru: { prev: 'Назад', next: 'Дальше', status: (page: number, total: number) => `Страница ${page} из ${total}` },
  he: { prev: 'הקודם', next: 'הבא', status: (page: number, total: number) => `עמוד ${page} מתוך ${total}` },
}

function pageHref(path: string, page: number) {
  if (page <= 1) return path
  const joiner = path.includes('?') ? '&' : '?'
  return `${path}${joiner}page=${page}`
}

export function ContentIndex({
  locale,
  kicker,
  title,
  items,
  path = '',
  page = 1,
  nested = false,
  summary,
  filterMode,
  level,
}: {
  locale: Locale
  kicker?: string
  title: string
  items: ArchiveItem[]
  path?: string
  page?: number
  nested?: boolean
  summary?: string
  filterMode?: 'areas' | 'topics'
  level?: 'h1' | 'h2'
}) {
  const Tag = nested ? 'section' : 'main'
  const Heading = level || (nested ? 'h2' : 'h1')
  const view = pageOf(items, page)
  const labels = pagerLabel[locale]
  const filters: PublicCategory[] = filterMode ? categoryFilters(items, filterMode, filterMode === 'areas' ? 10 : 8) : []

  return (
    <Tag className={nested ? 'mt-14' : 'relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8'}>
      {kicker ? <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-400">{kicker}</p> : null}
      <Heading className={`${kicker ? 'mt-3' : ''} max-w-4xl text-3xl font-bold tracking-tight text-white ${nested ? 'text-2xl' : 'sm:text-5xl'}`}>
        {title}
      </Heading>
      {summary ? <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">{summary}</p> : null}
      {filterMode ? (
        <CategoryBrowser locale={locale} items={items} filters={filters} mode={filterMode} />
      ) : view.items.length ? (
        <CardGrid locale={locale} items={view.items} />
      ) : (
        <p className="mt-8 text-slate-400">{emptyArchiveLabel(locale)}</p>
      )}
      {!filterMode && view.totalPages > 1 && path ? (
        <nav className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm" aria-label={labels.status(view.current, view.totalPages)}>
          {view.current > 1 ? (
            <Link href={pageHref(path, view.current - 1)} className="rounded-lg border border-white/10 px-4 py-2 text-white hover:border-emerald-400/40">
              {labels.prev}
            </Link>
          ) : <span />}
          <span className="font-mono text-xs text-slate-400">{labels.status(view.current, view.totalPages)}</span>
          {view.current < view.totalPages ? (
            <Link href={pageHref(path, view.current + 1)} className="rounded-lg border border-white/10 px-4 py-2 text-white hover:border-emerald-400/40">
              {labels.next}
            </Link>
          ) : <span />}
        </nav>
      ) : null}
    </Tag>
  )
}

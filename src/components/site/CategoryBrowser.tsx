'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

import type { Locale } from '@/i18n/config'

function pageHref(locale: Locale, path: string) {
  if (/^\/(en|ru|he)(\/|$)/.test(path)) return path
  return `/${locale}${path.startsWith('/') ? path : `/${path}`}`
}
import { allAreasLabel, allTopicsLabel, type PublicCategory } from '@/lib/category-public'
import { emptyArchiveLabel, pageOf, type ArchiveItem } from '@/lib/archive-view'

const pagerLabel = {
  en: { prev: 'Previous', next: 'Next', status: (page: number, total: number) => `Page ${page} of ${total}` },
  ru: { prev: 'Назад', next: 'Дальше', status: (page: number, total: number) => `Страница ${page} из ${total}` },
  he: { prev: 'הקודם', next: 'הבא', status: (page: number, total: number) => `עמוד ${page} מתוך ${total}` },
}

export function CategoryBrowser({
  locale,
  items,
  filters,
  mode = 'areas',
}: {
  locale: Locale
  items: ArchiveItem[]
  filters: PublicCategory[]
  mode?: 'areas' | 'topics'
}) {
  const [active, setActive] = useState('all')
  const [page, setPage] = useState(1)
  const labels = pagerLabel[locale]
  const filtered = useMemo(
    () => (active === 'all' ? items : items.filter((item) => item.categories?.some((category) => category.slug === active))),
    [active, items],
  )
  const view = pageOf(filtered, page)
  const allLabel = mode === 'topics' ? allTopicsLabel(locale) : allAreasLabel(locale)

  return (
    <>
      {filters.length ? (
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={allLabel}>
          <FilterButton active={active === 'all'} onClick={() => { setActive('all'); setPage(1) }}>
            {allLabel}
          </FilterButton>
          {filters.map((filter) => (
            <FilterButton
              key={filter.slug}
              active={active === filter.slug}
              onClick={() => { setActive(filter.slug); setPage(1) }}
            >
              {filter.name}
            </FilterButton>
          ))}
        </div>
      ) : null}
      {view.items.length ? (
        <CardGrid locale={locale} items={view.items} />
      ) : (
        <p className="mt-8 text-slate-400">{emptyArchiveLabel(locale)}</p>
      )}
      {view.totalPages > 1 ? (
        <nav className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm" aria-label={labels.status(view.current, view.totalPages)}>
          {view.current > 1 ? (
            <button type="button" className="rounded-lg border border-white/10 px-4 py-2 text-white hover:border-emerald-400/40" onClick={() => setPage(view.current - 1)}>
              {labels.prev}
            </button>
          ) : <span />}
          <span className="font-mono text-xs text-slate-400">{labels.status(view.current, view.totalPages)}</span>
          {view.current < view.totalPages ? (
            <button type="button" className="rounded-lg border border-white/10 px-4 py-2 text-white hover:border-emerald-400/40" onClick={() => setPage(view.current + 1)}>
              {labels.next}
            </button>
          ) : <span />}
        </nav>
      ) : null}
    </>
  )
}

function FilterButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
        active
          ? 'bg-white text-slate-950 shadow-md'
          : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
      }`}
    >
      {children}
    </button>
  )
}

export function CardGrid({ locale, items }: { locale: Locale; items: ArchiveItem[] }) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const label = item.categories?.[0]?.name
        return (
          <Link
            key={item.path}
            href={pageHref(locale, item.path)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F19] transition hover:-translate-y-1 hover:border-emerald-400/40"
          >
            {item.coverUrl ? (
              <img src={item.coverUrl} alt="" className="aspect-[16/10] w-full object-cover" />
            ) : (
              <div className="aspect-[16/10] w-full bg-[radial-gradient(circle_at_top,rgba(52,211,153,0.18),transparent_55%),rgba(255,255,255,0.03)]" />
            )}
            <span className="flex flex-1 flex-col p-5">
              {label ? (
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">{label}</span>
              ) : null}
              <span className="mt-2 block text-lg font-semibold leading-snug text-white group-hover:text-emerald-300">{item.title}</span>
              {item.summary ? <span className="mt-3 line-clamp-3 text-sm font-normal leading-6 text-slate-400">{item.summary}</span> : null}
              {item.publishedAt ? (
                <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
                  {new Date(item.publishedAt).toLocaleDateString(locale === 'he' ? 'he-IL' : locale === 'ru' ? 'ru-RU' : 'en-GB')}
                </span>
              ) : null}
            </span>
          </Link>
        )
      })}
    </div>
  )
}

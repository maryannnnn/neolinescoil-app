import Link from 'next/link'

import type { Locale } from '@/i18n/config'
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
}: {
  locale: Locale
  kicker?: string
  title: string
  items: ArchiveItem[]
  path?: string
  page?: number
  nested?: boolean
}) {
  const Tag = nested ? 'section' : 'main'
  const Heading = nested ? 'h2' : 'h1'
  const view = pageOf(items, page)
  const labels = pagerLabel[locale]

  return (
    <Tag className={nested ? 'mt-14' : 'relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8'}>
      {kicker ? <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-400">{kicker}</p> : null}
      <Heading className={`${kicker ? 'mt-3' : ''} text-3xl font-bold tracking-tight text-white ${nested ? 'text-2xl' : 'sm:text-5xl'}`}>
        {title}
      </Heading>
      {view.items.length ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {view.items.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F19] transition hover:-translate-y-1 hover:border-emerald-400/40"
            >
              {item.coverUrl ? (
                <img src={item.coverUrl} alt="" className="aspect-[16/10] w-full object-cover" />
              ) : (
                <div className="aspect-[16/10] w-full bg-white/[0.03]" />
              )}
              <span className="block p-5">
                <span className="block text-lg font-semibold leading-snug text-white group-hover:text-emerald-300">{item.title}</span>
                {item.summary ? <span className="mt-2 block text-sm font-normal leading-6 text-slate-400">{item.summary}</span> : null}
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="mt-8 text-slate-400">{emptyArchiveLabel(locale)}</p>
      )}
      {view.totalPages > 1 && path ? (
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

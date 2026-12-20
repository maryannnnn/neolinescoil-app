'use client'

import { useEffect, useRef, useState } from 'react'
import { Star } from 'lucide-react'

import type { Locale } from '@/i18n/config'
import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_URL } from '@/lib/google-reviews'

const CONTROLS: Record<Locale, { prev: string; next: string; more: string; less: string }> = {
  en: { prev: 'Previous review', next: 'Next review', more: 'Read more', less: 'Show less' },
  ru: { prev: 'Предыдущий отзыв', next: 'Следующий отзыв', more: 'Развернуть отзыв', less: 'Свернуть' },
  he: { prev: 'ביקורת קודמת', next: 'ביקורת הבאה', more: 'לקרוא עוד', less: 'להסתיר' },
}

function ReviewText({ text, more, less }: { text: string; more: string; less: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-4 flex flex-1 flex-col">
      <p className={`nl-review-copy text-sm leading-relaxed text-slate-300 ${open ? '' : 'line-clamp-5'}`}>{text}</p>
      <button
        type="button"
        className="mt-3 self-start border-b border-current text-sm font-semibold text-white"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? less : more}
      </button>
    </div>
  )
}

function reviewDate(time: string, locale: Locale) {
  if (!time) return ''
  const lang = locale === 'he' ? 'he-IL' : locale === 'ru' ? 'ru-RU' : 'en-GB'
  return new Date(Number(time) * 1000).toLocaleDateString(lang, { month: 'short', year: 'numeric' })
}

export function GoogleReviews({
  locale,
  eyebrow,
  title,
  ratingText,
}: {
  locale: Locale
  eyebrow: string
  title: string
  ratingText: string
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    if (document.documentElement.hasAttribute('data-a11y-motion')) return
    const timer = window.setInterval(() => {
      if (paused) return
      const card = el.querySelector<HTMLElement>('[data-review]')
      const step = (card?.offsetWidth || 320) + 16
      const max = el.scrollWidth - el.clientWidth
      if (el.scrollLeft >= max - 8) el.scrollTo({ left: 0, behavior: 'smooth' })
      else el.scrollBy({ left: step, behavior: 'smooth' })
    }, 6000)
    return () => window.clearInterval(timer)
  }, [paused])

  const move = (direction: 1 | -1) => {
    const el = scroller.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-review]')
    const step = (card?.offsetWidth || 320) + 16
    el.scrollBy({ left: step * direction, behavior: 'smooth' })
  }

  return (
    <section
      id="reviews"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">{eyebrow}</span>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-2"
          >
            <span className="flex text-amber-400" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} className="h-4 w-4 fill-amber-400" />
              ))}
            </span>
            <span className="text-xs font-semibold text-amber-200">{ratingText}</span>
          </a>
          <button type="button" className="nl-themebar-btn" aria-label={CONTROLS[locale].prev} onClick={() => move(-1)}>
            ‹
          </button>
          <button type="button" className="nl-themebar-btn" aria-label={CONTROLS[locale].next} onClick={() => move(1)}>
            ›
          </button>
        </div>
      </div>

      <div ref={scroller} className="nl-reviews mt-8" dir="ltr" tabIndex={0}>
        {GOOGLE_REVIEWS.map((review) => (
          <article
            key={review.name}
            data-review=""
            dir="auto"
            className="nl-review-card flex h-full flex-col rounded-2xl border border-white/10 bg-[#0B0F19] p-6"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center gap-3">
                <span className="relative h-10 w-10 shrink-0">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/15 text-sm font-bold text-amber-700">
                    {review.name.slice(0, 1)}
                  </span>
                  <img
                    src={review.photo}
                    alt=""
                    width={40}
                    height={40}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-10 w-10 rounded-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none'
                    }}
                  />
                </span>
                <div>
                  <div className="text-sm font-bold text-white">{review.name}</div>
                  <div className="font-mono text-[11px] text-slate-400">
                    Google{review.time ? ` · ${reviewDate(review.time, locale)}` : ''}
                  </div>
                </div>
              </div>
              <div className="mt-3 flex text-amber-400" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-3.5 w-3.5 fill-amber-400" />
                ))}
              </div>
              <ReviewText text={review.text} more={CONTROLS[locale].more} less={CONTROLS[locale].less} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

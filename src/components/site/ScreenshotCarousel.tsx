'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'

const LABELS = {
  ru: {
    open: (label: string, index: number) => `${label}: открыть изображение ${index}`,
    shot: (label: string, index: number) => `${label}, скриншот ${index}`,
    prev: 'Предыдущий скриншот',
    next: 'Следующий скриншот',
    close: 'Закрыть',
    fullscreen: 'На весь экран',
  },
  en: {
    open: (label: string, index: number) => `${label}: open image ${index}`,
    shot: (label: string, index: number) => `${label}, screenshot ${index}`,
    prev: 'Previous screenshot',
    next: 'Next screenshot',
    close: 'Close',
    fullscreen: 'Full screen',
  },
  he: {
    open: (label: string, index: number) => `${label}: לפתוח תמונה ${index}`,
    shot: (label: string, index: number) => `${label}, צילום מסך ${index}`,
    prev: 'צילום המסך הקודם',
    next: 'צילום המסך הבא',
    close: 'סגור',
    fullscreen: 'מסך מלא',
  },
} as const

export function ScreenshotCarousel({
  urls,
  label,
  locale = 'ru',
}: {
  urls: string[]
  label: string
  locale?: 'ru' | 'en' | 'he'
}) {
  const copy = LABELS[locale]
  const scrollerRef = useRef<HTMLDivElement>(null)
  const lightboxRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const count = urls.length

  const goTo = useCallback((next: number) => {
    if (!count) return
    const normalized = (next + count) % count
    setIndex(normalized)
    const scroller = scrollerRef.current
    const slide = scroller?.children[normalized] as HTMLElement | undefined
    slide?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [count])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (document.fullscreenElement) void document.exitFullscreen()
        else setOpen(false)
      }
      if (event.key === 'ArrowRight') goTo(index + 1)
      if (event.key === 'ArrowLeft') goTo(index - 1)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, index, count, goTo])

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const onScroll = () => {
      const slides = Array.from(scroller.children) as HTMLElement[]
      const center = scroller.scrollLeft + scroller.clientWidth / 2
      let nearest = 0
      let distance = Number.POSITIVE_INFINITY
      slides.forEach((slide, slideIndex) => {
        const slideCenter = slide.offsetLeft + slide.clientWidth / 2
        const nextDistance = Math.abs(slideCenter - center)
        if (nextDistance < distance) {
          distance = nextDistance
          nearest = slideIndex
        }
      })
      setIndex(nearest)
    }
    scroller.addEventListener('scroll', onScroll, { passive: true })
    return () => scroller.removeEventListener('scroll', onScroll)
  }, [count])

  if (!count) return null

  const enterFullscreen = async () => {
    const node = lightboxRef.current
    if (!node) return
    if (document.fullscreenElement) await document.exitFullscreen()
    else await node.requestFullscreen()
  }

  return (
    <div className="mt-4">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/30">
        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          dir="ltr"
        >
          {urls.map((url, slideIndex) => (
            <button
              key={url}
              type="button"
              onClick={() => {
                setIndex(slideIndex)
                setOpen(true)
              }}
              className="w-full shrink-0 snap-center"
              aria-label={copy.open(label, slideIndex + 1)}
            >
              <img src={url} alt={copy.shot(label, slideIndex + 1)} className="max-h-[70vh] w-full object-contain" />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/65 p-2 text-white"
          aria-label={copy.prev}
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/65 p-2 text-white"
          aria-label={copy.next}
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
      <p className="mt-3 text-center font-mono text-xs text-slate-300">
        {index + 1} / {count}
      </p>

      {open && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={lightboxRef}
              className="fixed inset-0 flex items-center justify-center p-4"
              style={{ zIndex: 120, backgroundColor: 'rgba(0, 0, 0, 0.92)' }}
              onClick={() => setOpen(false)}
              onTouchStart={(event) => {
                touchStartX.current = event.changedTouches[0]?.clientX ?? null
              }}
              onTouchEnd={(event) => {
                const start = touchStartX.current
                const end = event.changedTouches[0]?.clientX
                touchStartX.current = null
                if (start == null || end == null) return
                const delta = end - start
                if (delta > 40) goTo(index - 1)
                if (delta < -40) goTo(index + 1)
              }}
            >
              <div className="relative flex h-full w-full max-w-6xl flex-col items-center justify-center" onClick={(event) => event.stopPropagation()} dir="ltr">
                <img src={urls[index]} alt={copy.shot(label, index + 1)} className="max-h-[86vh] w-full object-contain" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white"
                  aria-label={copy.close}
                >
                  <X className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => void enterFullscreen()}
                  className="absolute right-14 top-3 rounded-full bg-black/60 p-2 text-white"
                  aria-label={copy.fullscreen}
                >
                  <Maximize2 className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(index - 1)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white"
                  aria-label={copy.prev}
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(index + 1)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white"
                  aria-label={copy.next}
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
                <p className="mt-3 text-center font-mono text-xs text-slate-300">
                  {index + 1} / {count}
                </p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}

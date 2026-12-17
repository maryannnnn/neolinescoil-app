'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export function PhotoAlbum({ urls }: { urls: string[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const count = urls.length

  useEffect(() => {
    if (open == null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(null)
      if (event.key === 'ArrowRight') setOpen((current) => (current == null ? current : (current + 1) % count))
      if (event.key === 'ArrowLeft') setOpen((current) => (current == null ? current : (current - 1 + count) % count))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, count])

  if (!count) return null

  return (
    <>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {urls.map((url, index) => (
          <button
            key={url}
            type="button"
            onClick={() => setOpen(index)}
            className="overflow-hidden rounded-xl border border-white/10 text-left"
          >
            <img src={url} alt="" className="aspect-[4/3] w-full object-cover" />
          </button>
        ))}
      </div>
      {open != null ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/88 p-4"
          onClick={() => setOpen(null)}
        >
          <div className="relative w-full max-w-5xl" onClick={(event) => event.stopPropagation()} dir="ltr">
            <img src={urls[open]} alt="" className="max-h-[82vh] w-full rounded-xl object-contain" />
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setOpen((open - 1 + count) % count)}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => setOpen((open + 1) % count)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <p className="mt-3 text-center font-mono text-xs text-slate-300">
              {open + 1} / {count}
            </p>
          </div>
        </div>
      ) : null}
    </>
  )
}

'use client'

import { useEffect, useState } from 'react'

import { isPalette, PALETTE_STORAGE_KEY, PALETTES, VISIBLE_PALETTE_IDS, type PaletteId } from '@/design/palettes'
import type { Locale } from '@/i18n/config'

const LABELS: Record<Locale, string> = {
  en: 'Themes',
  ru: 'Темы',
  he: 'ערכות',
}

export function ThemeBar({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<PaletteId>('brief')
  const choices = PALETTES.filter((item) => (VISIBLE_PALETTE_IDS as readonly string[]).includes(item.id))

  useEffect(() => {
    const saved = window.localStorage.getItem(PALETTE_STORAGE_KEY)
    const visible = (VISIBLE_PALETTE_IDS as readonly string[]).includes(saved || '')
    const next = visible && isPalette(saved) ? saved : 'brief'
    setActive(next)
    document.documentElement.setAttribute('data-palette', next)
    window.localStorage.setItem(PALETTE_STORAGE_KEY, next)
  }, [])

  const choose = (id: PaletteId) => {
    setActive(id)
    document.documentElement.setAttribute('data-palette', id)
    window.localStorage.setItem(PALETTE_STORAGE_KEY, id)
  }

  return (
    <div className="nl-themebar">
      <p className="nl-themebar-label">{LABELS[locale]}</p>
      <div className="nl-themebar-track" role="listbox" aria-label={LABELS[locale]}>
        {choices.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === active}
            className="nl-themebar-btn"
            data-active={item.id === active ? 'true' : 'false'}
            onClick={() => choose(item.id)}
          >
            <span className="nl-swatch" style={{ backgroundColor: item.swatch }} />
            <span>{item.name[locale]}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

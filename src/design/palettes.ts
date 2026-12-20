import type { Locale } from '@/i18n/config'

export const PALETTE_IDS = ['signal', 'brief', 'model', 'index', 'atelier', 'terminal', 'audit'] as const
/** Designs kept in the stylesheet. Only these are offered in the theme bar. */
export const VISIBLE_PALETTE_IDS = ['brief'] as const
export type PaletteId = (typeof PALETTE_IDS)[number]

export const PALETTE_STORAGE_KEY = 'neolines-palette'

export const PALETTES: Array<{
  id: PaletteId
  swatch: string
  name: Record<Locale, string>
}> = [
  { id: 'signal', swatch: '#34d399', name: { en: 'Signal', ru: 'Сигнал', he: 'אות' } },
  { id: 'brief', swatch: '#0f3d4c', name: { en: 'Brief', ru: 'Бриф', he: 'בריף' } },
  { id: 'model', swatch: '#a78bfa', name: { en: 'Model Lab', ru: 'Модель', he: 'מודל' } },
  { id: 'index', swatch: '#b6f25c', name: { en: 'Index', ru: 'Индекс', he: 'אינדקס' } },
  { id: 'atelier', swatch: '#4f46e5', name: { en: 'Atelier', ru: 'Ателье', he: 'סטודיו' } },
  { id: 'terminal', swatch: '#3dff9a', name: { en: 'Terminal', ru: 'Терминал', he: 'טרמינל' } },
  { id: 'audit', swatch: '#f0a05a', name: { en: 'Night Audit', ru: 'Аудит', he: 'ביקורת' } },
]

export function isPalette(value: string | null): value is PaletteId {
  return PALETTE_IDS.includes(value as PaletteId)
}

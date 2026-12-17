export const locales = ['en', 'ru', 'he'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export const localeMeta: Record<Locale, { dir: 'ltr' | 'rtl'; htmlLang: string; label: string }> = {
  en: { dir: 'ltr', htmlLang: 'en', label: 'EN' },
  ru: { dir: 'ltr', htmlLang: 'ru', label: 'RU' },
  he: { dir: 'rtl', htmlLang: 'he', label: 'עב' },
}

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale)
}

export function localePath(locale: Locale, path = '') {
  const suffix = path.startsWith('/') ? path : path ? `/${path}` : ''
  return `/${locale}${suffix}`
}

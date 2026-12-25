import type { Locale } from '@/i18n/config'
import type { PublicCategory } from '@/lib/category-public'

export type ArchiveItem = {
  title: string
  path: string
  summary: string
  coverUrl?: string
  categories?: PublicCategory[]
  publishedAt?: string
  tags?: PublicCategory[]
  publicationType?: string
  collection?: string
}

export const ARCHIVE_PAGE_SIZE = 18

export function pageOf<T>(items: T[], page: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / ARCHIVE_PAGE_SIZE) || 1)
  const current = Math.min(Math.max(Number.isFinite(page) ? page : 1, 1), totalPages)
  const start = (current - 1) * ARCHIVE_PAGE_SIZE
  return {
    items: items.slice(start, start + ARCHIVE_PAGE_SIZE),
    current,
    totalPages,
    total: items.length,
  }
}

export function emptyArchiveLabel(locale: Locale) {
  return {
    en: 'No published pages in this section yet.',
    ru: 'В этом разделе пока нет опубликованных страниц.',
    he: 'אין עדיין עמודים שפורסמו במדור הזה.',
  }[locale]
}

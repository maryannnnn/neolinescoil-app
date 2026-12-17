import type { Locale } from '@/i18n/config'

export const A11Y_COPY: Record<
  Locale,
  {
    open: string
    title: string
    close: string
    textSize: string
    lineHeight: string
    letterSpacing: string
    decrease: string
    increase: string
    contrast: string
    invert: string
    stopMotion: string
    underline: string
    highlight: string
    readable: string
    reset: string
  }
> = {
  en: {
    open: 'Accessibility options',
    title: 'Accessibility',
    close: 'Close accessibility panel',
    textSize: 'Text size',
    lineHeight: 'Line spacing',
    letterSpacing: 'Letter spacing',
    decrease: 'Decrease',
    increase: 'Increase',
    contrast: 'High contrast',
    invert: 'Invert colors',
    stopMotion: 'Stop animations',
    underline: 'Underline links',
    highlight: 'Highlight links',
    readable: 'Readable mode',
    reset: 'Reset all',
  },
  ru: {
    open: 'Параметры доступности',
    title: 'Доступность',
    close: 'Закрыть панель доступности',
    textSize: 'Размер текста',
    lineHeight: 'Межстрочный интервал',
    letterSpacing: 'Межбуквенный интервал',
    decrease: 'Уменьшить',
    increase: 'Увеличить',
    contrast: 'Высокий контраст',
    invert: 'Инверсия цвета',
    stopMotion: 'Остановить анимации',
    underline: 'Подчёркивать ссылки',
    highlight: 'Выделять ссылки',
    readable: 'Режим чтения',
    reset: 'Сбросить всё',
  },
  he: {
    open: 'אפשרויות נגישות',
    title: 'נגישות',
    close: 'סגירת לוח הנגישות',
    textSize: 'גודל טקסט',
    lineHeight: 'ריווח שורות',
    letterSpacing: 'ריווח אותיות',
    decrease: 'הקטן',
    increase: 'הגדל',
    contrast: 'ניגודיות גבוהה',
    invert: 'היפוך צבעים',
    stopMotion: 'עצירת אנימציות',
    underline: 'קו תחתון לקישורים',
    highlight: 'הדגשת קישורים',
    readable: 'מצב קריאה',
    reset: 'איפוס הכל',
  },
}

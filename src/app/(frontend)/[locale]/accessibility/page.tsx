import Link from 'next/link'
import { notFound } from 'next/navigation'

import { isLocale, type Locale } from '@/i18n/config'

const COPY: Record<Locale, { title: string; body: string; back: string }> = {
  en: {
    title: 'Accessibility Statement (הצהרת נגישות)',
    body: 'We aim to meet Israeli Standard SI 5568 / WCAG 2.0 AA. The site includes a language switcher, keyboard-accessible navigation, high-contrast and larger-text controls, and RTL support for Hebrew. If you encounter a barrier, contact us at 053-897-48-02.',
    back: 'Back to home',
  },
  ru: {
    title: 'Декларация доступности (הצהרת נגישות)',
    body: 'Мы ориентируемся на израильский стандарт SI 5568 / WCAG 2.0 AA. На сайте есть переключатель языка, навигация с клавиатуры, режимы высокой контрастности и увеличенного шрифта, а также RTL для иврита. Если вы столкнулись с барьером, напишите нам: 053-897-48-02.',
    back: 'На главную',
  },
  he: {
    title: 'הצהרת נגישות',
    body: 'אנו פועלים לעמידה בתקן ישראלי 5568 / WCAG 2.0 AA. באתר יש מחליף שפה, ניווט במקלדת, מצב ניגודיות גבוהה והגדלת טקסט, ותמיכה מלאה ב-RTL. אם נתקלתם בחסם נגישות, צרו קשר בטלפון 053-897-48-02.',
    back: 'חזרה לדף הבית',
  },
}

export default async function AccessibilityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = COPY[locale]

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-100" style={{ background: '#07090E', minHeight: '100vh' }}>
      <h1 className="text-3xl font-bold">{t.title}</h1>
      <p className="mt-6 text-slate-300 leading-relaxed">{t.body}</p>
      <Link href={`/${locale}`} className="mt-10 inline-block text-emerald-400 hover:underline">
        {t.back}
      </Link>
    </main>
  )
}

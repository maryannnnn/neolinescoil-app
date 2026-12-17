import Link from 'next/link'
import { notFound } from 'next/navigation'

import { isLocale, type Locale } from '@/i18n/config'

const COPY: Record<Locale, { title: string; body: string; back: string }> = {
  en: {
    title: 'Privacy Policy',
    body: 'Neolines processes contact details you submit through audit and contact forms solely to respond to your request. We do not sell personal data. You may ask us to delete your lead record at any time via WhatsApp or email.',
    back: 'Back to home',
  },
  ru: {
    title: 'Политика конфиденциальности',
    body: 'Neolines обрабатывает контактные данные из форм аудита и связи только для ответа на ваш запрос. Мы не продаём персональные данные. Вы можете запросить удаление заявки в любой момент через WhatsApp или email.',
    back: 'На главную',
  },
  he: {
    title: 'מדיניות פרטיות',
    body: 'Neolines מעבדת פרטי קשר שנשלחים בטפסי האבחון והיצירת קשר רק לצורך מענה לפנייה. איננו מוכרים מידע אישי. ניתן לבקש מחיקת ליד בכל עת בוואטסאפ או במייל.',
    back: 'חזרה לדף הבית',
  },
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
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

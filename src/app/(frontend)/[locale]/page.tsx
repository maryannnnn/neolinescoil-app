import { notFound } from 'next/navigation'

import { HomePage } from '@/components/site/HomePage'
import { isLocale } from '@/i18n/config'
import { listCaseStudies, listPublished } from '@/lib/cms'

type Props = {
  params: Promise<{ locale: string }>
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const [studies, portfolio, articles] = await Promise.all([
    listCaseStudies(locale, 12).catch(() => []),
    listPublished('cases', locale, 12).catch(() => []),
    listPublished('articles', locale, 12).catch(() => []),
  ])
  const tunitsky = portfolio.filter((doc) => {
    const path = String(doc.path || '')
    const title = String(doc.title || '')
    return /tunitsk/i.test(path) || /tunitsk|туниц|טוניצ/i.test(title)
  })
  const cases = [...tunitsky, ...studies.filter((doc) => !tunitsky.some((item) => item.path === doc.path))].slice(0, 9)
  return <HomePage locale={locale} cmsCases={cases} cmsArticles={articles} />
}

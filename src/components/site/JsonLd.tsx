import { CONTENT } from '@/i18n/content'
import type { Locale } from '@/i18n/config'

export function JsonLd({ locale }: { locale: Locale }) {
  const t = CONTENT[locale]
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://neolines.co.il'
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${site}/#organization`,
        name: 'Neolines',
        url: site,
        telephone: ['+972538974802', '+972515974802'],
        areaServed: ['IL', 'US', 'EU'],
        availableLanguage: ['en', 'ru', 'he'],
        description: t.hero.subtitle,
      },
      {
        '@type': 'WebSite',
        '@id': `${site}/#website`,
        url: site,
        name: 'Neolines',
        inLanguage: locale,
        publisher: { '@id': `${site}/#organization` },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

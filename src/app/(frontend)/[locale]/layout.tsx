import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'

import { Analytics } from '@/components/site/Analytics'
import { JsonLd } from '@/components/site/JsonLd'
import { SiteChrome } from '@/components/site/SiteChrome'
import { NAVIGATION } from '@/config/navigation'
import { isLocale, localeMeta, locales, type Locale } from '@/i18n/config'
import { CONTENT } from '@/i18n/content'
import { findFrontPage, findNavigation } from '@/lib/cms'
import { navFromCms } from '@/lib/nav-from-cms'
import '../globals.css'
import '@/design/palettes.css'

type Props = {
  children: ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params
  if (!isLocale(raw)) return {}
  const locale = raw as Locale
  const t = CONTENT[locale]
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://neolines.co.il'
  let front: Awaited<ReturnType<typeof findFrontPage>> | null = null
  try {
    front = await findFrontPage(locale)
  } catch {
    front = null
  }
  const seo = (front as { seo?: { metaTitle?: string | null; metaDescription?: string | null } } | null)?.seo

  return {
    title: {
      default: seo?.metaTitle || 'Neolines — AI Visibility',
      template: '%s · Neolines',
    },
    description: seo?.metaDescription || t.hero.subtitle,
    metadataBase: new URL(site),
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      ],
    },
    robots: { index: true, follow: true },
    alternates: {
      canonical: locale === 'en' ? site : `${site}/${locale}`,
      languages: {
        en: site,
        ru: `${site}/ru`,
        he: `${site}/he`,
        'x-default': site,
      },
    },
    openGraph: {
      title: `${t.hero.titleLine1} ${t.hero.titleLine2}`,
      description: t.hero.subtitle,
      locale: localeMeta[locale].htmlLang,
      type: 'website',
    },
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const meta = localeMeta[raw]
  let navigation = NAVIGATION[raw]
  try {
    const cmsNav = await findNavigation(raw)
    const mapped = navFromCms(cmsNav)
    if (mapped.length) navigation = mapped
  } catch {
    navigation = NAVIGATION[raw]
  }

  return (
    <html lang={meta.htmlLang} dir={meta.dir} data-palette="signal" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var r=document.documentElement;var p=localStorage.getItem('neolines-palette');if(p==='signal'||p==='brief'||p==='model'||p==='index'||p==='atelier'||p==='terminal'||p==='audit')r.setAttribute('data-palette',p);var s=JSON.parse(localStorage.getItem('neolines-a11y')||'null');if(!s)return;if(s.textScale)r.setAttribute('data-a11y-text',String(s.textScale));if(s.lineHeight)r.setAttribute('data-a11y-line',String(s.lineHeight));if(s.letterSpacing)r.setAttribute('data-a11y-letter',String(s.letterSpacing));if(s.contrast)r.setAttribute('data-a11y-contrast','');if(s.invert)r.setAttribute('data-a11y-invert','');if(s.reduceMotion)r.setAttribute('data-a11y-motion','');if(s.underlineLinks)r.setAttribute('data-a11y-underline','');if(s.highlightLinks)r.setAttribute('data-a11y-highlight','');if(s.readable)r.setAttribute('data-a11y-readable','');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#07090E] antialiased">
        <Analytics />
        <JsonLd locale={raw} />
        <SiteChrome locale={raw} navigation={navigation}>
          {children}
        </SiteChrome>
      </body>
    </html>
  )
}

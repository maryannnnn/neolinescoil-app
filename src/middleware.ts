import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { defaultLocale, isLocale, type Locale } from './i18n/config'

const LOCALE_COOKIE = 'nl-locale'

function fromAcceptLanguage(header: string | null): Locale {
  if (!header) return defaultLocale
  const ranked = header
    .split(',')
    .map((part) => {
      const [raw, ...params] = part.trim().split(';')
      const qParam = params.find((item) => item.trim().startsWith('q='))
      const q = qParam ? Number(qParam.trim().slice(2)) : 1
      return { tag: raw.toLowerCase(), q: Number.isFinite(q) ? q : 0 }
    })
    .sort((a, b) => b.q - a.q)

  for (const { tag } of ranked) {
    if (tag.startsWith('he') || tag.startsWith('iw')) return 'he'
    if (tag.startsWith('ru')) return 'ru'
    if (tag.startsWith('en')) return 'en'
  }
  return defaultLocale
}

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value
  if (saved && isLocale(saved)) return saved
  return fromAcceptLanguage(request.headers.get('accept-language'))
}

function remember(response: NextResponse, locale: Locale) {
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })
  return response
}

const PASSTHROUGH = ['/admin', '/api', '/_next', '/favicon.ico']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (PASSTHROUGH.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return NextResponse.next()
  }

  if (pathname.includes('.')) {
    return NextResponse.next()
  }

  const first = pathname.split('/')[1]
  if (isLocale(first)) {
    return remember(NextResponse.next(), first)
  }

  const url = request.nextUrl.clone()
  if (pathname === '/') {
    const locale = preferredLocale(request)
    url.pathname = `/${locale}`
    if (locale === defaultLocale) {
      return remember(NextResponse.rewrite(url), locale)
    }
    return remember(NextResponse.redirect(url, 307), locale)
  }

  url.pathname = `/${defaultLocale}${pathname}`
  return remember(NextResponse.rewrite(url), defaultLocale)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}

'use client'

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Menu, Terminal, X } from 'lucide-react'

import { NAVIGATION, type NavLink, type TopNavItem } from '@/config/navigation'
import { CONTENT } from '@/i18n/content'
import { isLocale, locales, type Locale } from '@/i18n/config'
import { ThemeBar } from '@/components/site/ThemeBar'
import { auditMessage, whatsappLink } from '@/lib/whatsapp'

function pageHref(locale: Locale, href: string) {
  if (/^(https?:|mailto:|tel:|#)/.test(href)) return href
  const path = href.startsWith('/') ? href : `/${href}`
  if (/^\/(en|ru|he)(\/|$)/.test(path)) return path
  return `/${locale}${path === '/' ? '' : path}`
}

function NavAnchor({
  locale,
  href,
  children,
  className,
  onClick,
  current,
}: {
  locale: Locale
  href?: string
  children: ReactNode
  className?: string
  onClick?: () => void
  current?: boolean
}) {
  if (!href) {
    return (
      <span className={className}>
        {children}
      </span>
    )
  }
  const target = pageHref(locale, href)
  return (
    <Link
      href={target}
      className={className}
      onClick={() => {
        document.cookie = `nl-locale=${locale};path=/;max-age=31536000;samesite=lax`
        window.setTimeout(() => onClick?.(), 0)
      }}
      aria-current={current ? 'page' : undefined}
    >
      {children}
    </Link>
  )
}

function normalizePath(path: string) {
  if (!path) return '/'
  const trimmed = path.replace(/\/+$/, '')
  return trimmed || '/'
}

function isActiveHref(href: string | undefined, pathname: string, locale: Locale) {
  if (!href) return false
  const target = normalizePath(href)
  const current = normalizePath(pathname)
  if (current === target || current.startsWith(`${target}/`)) return true
  const prefixed = normalizePath(`/${locale}${target}`)
  if (current === prefixed || current.startsWith(`${prefixed}/`)) return true
  const parts = current.split('/')
  if (isLocale(parts[1] || '')) {
    const stripped = normalizePath(`/${parts.slice(2).join('/')}`)
    if (stripped === target || stripped.startsWith(`${target}/`)) return true
  }
  return false
}

function MegaPanel({ item, onNavigate, pathname, locale }: { item: TopNavItem; onNavigate: () => void; pathname: string; locale: Locale }) {
  const columns = item.columns?.filter((col) => col.heading.label || col.items.length) ?? []
  const groups = item.groups ?? []
  const colCount = columns.length

  if (colCount > 0) {
    const colClass =
      colCount >= 6
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6'
        : colCount >= 4
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'

    return (
      <div className={`grid gap-x-8 gap-y-8 ${colClass}`}>
        {columns.map((col) => (
          <div key={`${col.heading.label}-${col.heading.href || 'heading'}`} className="min-w-0">
            <NavAnchor locale={locale}
              href={col.heading.href}
              onClick={onNavigate}
              current={isActiveHref(col.heading.href, pathname, locale)}
              className="mb-3 block border-s-2 border-emerald-400/70 ps-3 text-[13px] font-semibold leading-snug text-emerald-300 transition hover:text-emerald-200"
            >
              {col.heading.label}
            </NavAnchor>
            {col.items.length > 0 && (
              <ul className="space-y-0.5 ps-3">
                {col.items.map((link) => (
                  <MegaLink key={`${link.label}-${link.href}`} link={link} onNavigate={onNavigate} pathname={pathname} locale={locale} />
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    )
  }

  if (groups.length > 0) {
    return (
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.heading}>
            <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              {group.heading}
            </div>
            <ul className="space-y-0.5">
              {group.items.map((link) => (
                <MegaLink key={`${link.label}-${link.href}`} link={link} onNavigate={onNavigate} pathname={pathname} locale={locale} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    )
  }

  return null
}

function MegaLink({
  link,
  onNavigate,
  pathname,
  locale,
  nested = false,
}: {
  link: NavLink
  onNavigate: () => void
  pathname: string
  locale: Locale
  nested?: boolean
}) {
  const active = isActiveHref(link.href, pathname, locale)
  return (
    <li>
      <NavAnchor locale={locale}
        href={link.href}
        onClick={onNavigate}
        current={active}
        className={`block rounded-md px-2 py-1.5 text-[13px] leading-snug transition ${
          active ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
        } ${nested ? 'text-[12px] text-slate-400' : ''}`}
      >
        {link.label}
      </NavAnchor>
      {link.children && link.children.length > 0 && (
        <ul className="ms-2 mt-0.5 space-y-0.5 border-s border-white/10 ps-2">
          {link.children.map((child) => (
            <MegaLink
              key={`${child.label}-${child.href}`}
              link={child}
              onNavigate={onNavigate}
              pathname={pathname}
              locale={locale}
              nested
            />
          ))}
        </ul>
      )}
    </li>
  )
}

function MobileBranch({
  links,
  onNavigate,
  pathname,
  locale,
}: {
  links: NavLink[]
  onNavigate: () => void
  pathname: string
  locale: Locale
}) {
  return (
    <ul className="ms-3 space-y-1 border-s border-white/10 ps-3">
      {links.map((link) => {
        const active = isActiveHref(link.href, pathname, locale)
        return (
          <li key={`${link.label}-${link.href}`}>
            <NavAnchor locale={locale}
              href={link.href}
              onClick={onNavigate}
              current={active}
              className={`block rounded-md px-2 py-1.5 text-sm ${
                active ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {link.label}
            </NavAnchor>
            {link.children && link.children.length > 0 && (
              <MobileBranch links={link.children} onNavigate={onNavigate} pathname={pathname} locale={locale} />
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function SiteHeader({ locale, navigation }: { locale: Locale; navigation?: TopNavItem[] }) {
  const items = navigation?.length ? navigation : NAVIGATION[locale]
  const t = CONTENT[locale]
  const isRtl = t.dir === 'rtl'
  const pathname = usePathname()
  const auditHref = whatsappLink(auditMessage(locale))
  const [openId, setOpenId] = useState<string | null>(null)
  const [pinned, setPinned] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<string | null>(null)
  const barRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const menuId = useId()
  const [barHeight, setBarHeight] = useState(64)

  const clearTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  const closeDesktop = useCallback(() => {
    clearTimer()
    setOpenId(null)
    setPinned(false)
  }, [])

  const closeAll = useCallback(() => {
    closeDesktop()
    setMobileOpen(false)
    setMobileSection(null)
  }, [closeDesktop])

  const openItem = (id: string) => {
    clearTimer()
    setOpenId(id)
  }

  const scheduleClose = () => {
    if (pinned) return
    clearTimer()
    closeTimer.current = setTimeout(() => setOpenId(null), 180)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeAll])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!barRef.current?.contains(e.target as Node)) closeDesktop()
    }
    window.addEventListener('mousedown', onClick)
    return () => window.removeEventListener('mousedown', onClick)
  }, [closeDesktop])

  useEffect(() => {
    closeAll()
  }, [pathname, closeAll])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => () => clearTimer(), [])

  useEffect(() => {
    const el = barRef.current
    if (!el) return
    const update = () => setBarHeight(el.getBoundingClientRect().height)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [mobileOpen])

  const hasPanel = (item: TopNavItem) => Boolean(item.columns?.length || item.groups?.length)
  const openItemData = items.find((item) => item.id === openId && hasPanel(item))

  return (
    <header
      ref={barRef}
      className="relative sticky top-0 z-[80]"
      onMouseLeave={scheduleClose}
      onMouseEnter={clearTimer}
    >
      <ThemeBar locale={locale} />
      <div className="border-b border-white/10 bg-[#07090E]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="group flex shrink-0 items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
            <Terminal className="h-4 w-4" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-base font-bold tracking-wider text-white">NEOLINES</span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-slate-400">WEB & SEARCH SYSTEMS</span>
          </div>
        </Link>

        <nav className="hidden items-center xl:flex" aria-label="Primary">
          {items.map((item) => {
            const panel = hasPanel(item)
            const expanded = openId === item.id
            const current = isActiveHref(item.href, pathname, locale) || Boolean(expanded)
            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => {
                  if (panel) openItem(item.id)
                }}
              >
                {panel ? (
                  <button
                    type="button"
                    className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition ${
                      expanded ? 'bg-white/10 text-white' : 'text-slate-300 hover:text-white'
                    }`}
                    aria-expanded={expanded}
                    aria-haspopup="true"
                    aria-controls={`${menuId}-${item.id}`}
                    onFocus={() => openItem(item.id)}
                    onClick={() => {
                      if (expanded && pinned) {
                        closeDesktop()
                        return
                      }
                      setPinned(true)
                      openItem(item.id)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault()
                        setPinned(true)
                        openItem(item.id)
                      }
                    }}
                  >
                    {item.label}
                    <ChevronDown className={`h-3.5 w-3.5 transition ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <NavAnchor locale={locale}
                    href={item.href}
                    current={current}
                    className={`inline-flex items-center rounded-md px-3 py-2 text-sm font-medium transition ${
                      current ? 'text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </NavAnchor>
                )}
              </div>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="https://wa.me/972538974802"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20 2xl:flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>{t.nav.responsePill}</span>
          </a>
          <div
            className="flex items-center rounded-lg border border-white/10 bg-white/[0.03] p-0.5"
            role="group"
            aria-label="Language"
          >
            {locales.map((code) => (
              <Link
                key={code}
                href={`/${code}`}
                onClick={() => {
                  document.cookie = `nl-locale=${code};path=/;max-age=31536000;samesite=lax`
                }}
                className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold uppercase transition-all ${
                  locale === code ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                {CONTENT[code].langName}
              </Link>
            ))}
          </div>
          <a
            href={auditHref}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-300 xl:inline-flex"
          >
            <span>{t.nav.cta}</span>
            <ArrowUpRight className={`h-3.5 w-3.5 ${isRtl ? '-scale-x-100' : ''}`} />
          </a>
          <button
            type="button"
            className="rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/5 xl:hidden"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      </div>

      {openItemData && (
        <div
          id={`${menuId}-${openItemData.id}`}
          role="region"
          aria-label={openItemData.label}
          className="mega-panel fixed inset-x-0 z-[90] origin-top border-b border-white/10 bg-[#0B0F19] shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
          style={{ top: barHeight }}
        >
          <div className="mx-auto max-w-[90rem] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">{openItemData.label}</div>
                {openItemData.href && (
                  <NavAnchor locale={locale}
                    href={openItemData.href}
                    onClick={closeAll}
                    className="mt-1 inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white"
                  >
                    {openItemData.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </NavAnchor>
                )}
              </div>
              <button
                type="button"
                onClick={closeDesktop}
                className="rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-slate-400 hover:text-white"
              >
                Esc
              </button>
            </div>
            <MegaPanel item={openItemData} onNavigate={closeAll} pathname={pathname} locale={locale} />
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="max-h-[min(80vh,40rem)] overflow-y-auto border-t border-white/10 bg-[#0A0D14] px-4 py-4 xl:hidden">
          <div className="flex flex-col gap-1">
            {items.map((item) => {
              const panel = hasPanel(item)
              const expanded = mobileSection === item.id
              return (
                <div key={item.id} className="border-b border-white/5 py-1">
                  {panel ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between rounded-lg px-2 py-2.5 text-sm font-medium text-slate-100"
                        aria-expanded={expanded}
                        onClick={() => setMobileSection(expanded ? null : item.id)}
                      >
                        {item.label}
                        <ChevronDown className={`h-4 w-4 transition ${expanded ? 'rotate-180' : ''}`} />
                      </button>
                      {expanded && (
                        <div className="pb-3 pt-1">
                          {item.columns?.map((col) => (
                            <div key={`${col.heading.label}-${col.heading.href || 'h'}`} className="mb-3">
                              <NavAnchor locale={locale}
                                href={col.heading.href}
                                onClick={closeAll}
                                className="block px-2 py-1.5 text-sm font-semibold text-emerald-300"
                              >
                                {col.heading.label}
                              </NavAnchor>
                              {col.items.length > 0 && (
                                <MobileBranch links={col.items} onNavigate={closeAll} pathname={pathname} locale={locale} />
                              )}
                            </div>
                          ))}
                          {item.groups?.map((group) => (
                            <div key={group.heading} className="mb-3">
                              <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                                {group.heading}
                              </div>
                              <MobileBranch links={group.items} onNavigate={closeAll} pathname={pathname} locale={locale} />
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <NavAnchor locale={locale}
                      href={item.href}
                      onClick={closeAll}
                      className="block rounded-lg px-2 py-2.5 text-sm font-medium text-slate-100"
                    >
                      {item.label}
                    </NavAnchor>
                  )}
                </div>
              )
            })}
            <a
              href={auditHref}
              target="_blank"
              rel="noreferrer"
              onClick={closeAll}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              {t.nav.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

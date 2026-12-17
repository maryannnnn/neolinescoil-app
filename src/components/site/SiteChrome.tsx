'use client'

import type { ReactNode } from 'react'
import { MessageSquare } from 'lucide-react'

import { AccessibilityPanel } from '@/components/a11y/AccessibilityPanel'
import { AccessibilityProvider } from '@/components/a11y/AccessibilityProvider'
import { SiteHeader } from '@/components/site/SiteHeader'
import type { TopNavItem } from '@/config/navigation'
import type { Locale } from '@/i18n/config'

export function SiteChrome({
  locale,
  navigation,
  children,
}: {
  locale: Locale
  navigation?: TopNavItem[]
  children: ReactNode
}) {
  return (
    <AccessibilityProvider>
      <SiteHeader locale={locale} navigation={navigation} />
      {children}
      <a
        href="https://wa.me/972538974802"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 end-20 z-[55] flex items-center gap-2 rounded-full bg-emerald-400 px-4 py-3 text-xs font-bold text-slate-950 shadow-xl shadow-emerald-500/25 transition hover:bg-emerald-300"
      >
        <MessageSquare className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp • 15m</span>
      </a>
      <AccessibilityPanel locale={locale} />
    </AccessibilityProvider>
  )
}

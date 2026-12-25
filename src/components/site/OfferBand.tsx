import { MessageSquare, Send } from 'lucide-react'

import type { Locale } from '@/i18n/config'
import { offerCopy, telegramLink, whatsappLink, type OfferKind } from '@/lib/whatsapp'

export function OfferBand({
  locale,
  kind,
  pageTitle,
}: {
  locale: Locale
  kind: OfferKind
  pageTitle?: string
}) {
  const copy = offerCopy(locale, kind, pageTitle)
  return (
    <aside className="my-8 flex flex-col gap-4 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-base font-semibold text-white">{copy.title}</p>
        <p className="mt-1 text-sm leading-6 text-slate-300">{copy.text}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
        <a
          href={whatsappLink(copy.message)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-300"
        >
          <MessageSquare className="h-4 w-4" />
          <span>{copy.button}</span>
        </a>
        <a
          href={telegramLink()}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white hover:border-emerald-400/50"
        >
          <Send className="h-4 w-4" />
          <span>{copy.telegram}</span>
        </a>
      </div>
    </aside>
  )
}

export function splitArticleHtml(html: string) {
  const parts = html.split(/(<\/p>)/i)
  const blocks: string[] = []
  for (let index = 0; index < parts.length; index += 2) {
    const block = `${parts[index] || ''}${parts[index + 1] || ''}`.trim()
    if (block) blocks.push(block)
  }
  if (blocks.length < 4) return { before: html, after: '' }
  const middle = Math.ceil(blocks.length / 2)
  return {
    before: blocks.slice(0, middle).join('\n'),
    after: blocks.slice(middle).join('\n'),
  }
}

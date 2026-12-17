import { sanitizeWpHtml } from '@/lib/sanitize-html'

export function CmsHtml({ html, className }: { html?: string | null; className?: string }) {
  if (!html) return null
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: sanitizeWpHtml(html) }}
    />
  )
}

'use client'

import { useState } from 'react'

import { sanitizeWpHtml } from '@/lib/sanitize-html'

type Comment = {
  author?: string | null
  bodyHtml?: string | null
}

function faqItems(html: string) {
  return html
    .split(/<h3[^>]*>/i)
    .slice(1)
    .map((part) => {
      const [questionHtml, ...rest] = part.split(/<\/h3>/i)
      const question = (questionHtml || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
      const answer = rest.join('</h3>').trim()
      return { question, answer }
    })
    .filter((item) => item.question && item.answer)
}

export function FaqComments({
  faqTitle,
  faqHtml,
  commentsTitle,
  commentsCode,
  comments,
}: {
  faqTitle?: string | null
  faqHtml?: string | null
  commentsTitle?: string | null
  commentsCode?: string | null
  comments?: Comment[] | null
}) {
  const items = faqHtml ? faqItems(faqHtml) : []
  const threadHtml = commentsCode?.includes('mp-thread') ? sanitizeWpHtml(commentsCode) : ''
  const thread = threadHtml ? [] : (comments || []).filter((item) => item.author || item.bodyHtml)
  const [open, setOpen] = useState(0)

  if (!items.length && !thread.length && !threadHtml && !faqHtml) return null

  return (
    <div className="mt-16 space-y-14">
      {(items.length || faqHtml) && (
        <section>
          <h2 className="text-2xl font-bold text-white">{faqTitle || 'Questions and answers'}</h2>
          {items.length ? (
            <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {items.map((item, index) => {
                const expanded = open === index
                return (
                  <div key={`${item.question}-${index}`}>
                    <button
                      type="button"
                      className="flex w-full items-start justify-between gap-4 py-4 text-start text-base font-semibold text-white"
                      aria-expanded={expanded}
                      onClick={() => setOpen(expanded ? -1 : index)}
                    >
                      <span>{item.question}</span>
                      <span className="font-mono text-emerald-300">{expanded ? '−' : '+'}</span>
                    </button>
                    {expanded && (
                      <div
                        className="cms-content pb-5 text-slate-300"
                        dangerouslySetInnerHTML={{ __html: sanitizeWpHtml(item.answer) }}
                      />
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            <div
              className="cms-content mt-6"
              dangerouslySetInnerHTML={{ __html: sanitizeWpHtml(faqHtml || '') }}
            />
          )}
        </section>
      )}

      {threadHtml ? (
        <section>
          <h2 className="text-2xl font-bold text-white">{commentsTitle || 'Comments'}</h2>
          <div className="mp-thread mt-6" dangerouslySetInnerHTML={{ __html: threadHtml }} />
        </section>
      ) : null}

      {thread.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-white">{commentsTitle || 'Comments'}</h2>
          <div className="mt-6 space-y-4">
            {thread.map((comment, index) => (
              <article key={`${comment.author || 'comment'}-${index}`} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="font-semibold text-white">{comment.author}</div>
                {comment.bodyHtml ? (
                  <div
                    className="cms-content mt-3 text-sm"
                    dangerouslySetInnerHTML={{ __html: sanitizeWpHtml(comment.bodyHtml) }}
                  />
                ) : null}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

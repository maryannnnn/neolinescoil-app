'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Accessibility,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Layers,
  LineChart,
  MessageSquare,
  Phone,
  Search,
  Send,
  Sparkles,
  Star,
} from 'lucide-react'

import { CONTENT } from '@/i18n/content'
import { type Locale } from '@/i18n/config'
import { visibilityMessage, whatsappLink } from '@/lib/whatsapp'

type CmsDoc = {
  id?: number | string
  slug?: string | null
  title?: string | null
  path?: string | null
  category?: string | null
  summary?: string | null
  coverUrl?: string | null
  tag?: string | null
  readTime?: string | null
  challenge?: string | null
  solution?: string | null
  stack?: Array<{ tag?: string | null }> | null
  impact?: Array<{ point?: string | null }> | null
}

export function HomePage({
  locale,
  cmsCases = [],
  cmsArticles = [],
}: {
  locale: Locale
  cmsCases?: CmsDoc[]
  cmsArticles?: CmsDoc[]
}) {
  const [activeFilter, setActiveFilter] = useState('all');

  const t = CONTENT[locale];
  const isRtl = t.dir === 'rtl';
  const cmsCaseItems = cmsCases.map((doc) => ({
    id: String(doc.id ?? `${doc.slug || 'case'}`),
    category: doc.category || 'enterprise',
    categoryLabel: doc.category || '',
    title: doc.title || '',
    metric: '',
    summary: doc.summary || '',
    coverUrl: doc.coverUrl || '',
    path: doc.path || '',
    stack: (doc.stack || []).map((row) => row.tag).filter((tag): tag is string => Boolean(tag)),
    challenge: doc.challenge || '',
    solution: doc.solution || '',
    impact: (doc.impact || []).map((row) => row.point).filter((point): point is string => Boolean(point)),
  }))
  const caseItems = cmsCaseItems.length >= 4 ? cmsCaseItems : [...cmsCaseItems, ...t.cases.items.map((item) => ({ ...item, coverUrl: '', path: '' }))]
  const articleItems = cmsArticles.length
    ? cmsArticles.map((doc) => ({
        tag: doc.tag || '',
        readTime: doc.readTime || '',
        title: doc.title || '',
        summary: doc.summary || '',
        coverUrl: doc.coverUrl || '',
        href: doc.path || undefined,
      }))
    : t.insights.articles.map((art) => ({ ...art, href: undefined as string | undefined, coverUrl: '' }))

  const filteredCases =
    activeFilter === 'all'
      ? caseItems
      : caseItems.filter((item) => item.category === activeFilter);

  const askOnWhatsapp = (extra = '') =>
    whatsappLink(extra ? `${visibilityMessage(locale)} ${extra}` : visibilityMessage(locale))

  return (
    <div
      id="audit"
      dir={t.dir}
      className="min-h-screen bg-[#07090E] text-slate-100 transition-colors duration-300 selection:bg-emerald-500/30 selection:text-emerald-200"
    >
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden a11y-ambient">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/[0.07] blur-[140px]" />
        <div className="absolute top-[35%] right-[-10%] h-[420px] w-[420px] rounded-full bg-cyan-500/[0.05] blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '64px 64px'
          }}
        />
      </div>

      {/* ====================================================================
          HERO SECTION WITH LIVE ARCHITECTURAL TELEMETRY
         ==================================================================== */}
      <main className="relative z-0">
        <section className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:px-8 lg:pb-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left / Main Editorial Column */}
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                <span className="font-mono text-[11px] font-medium tracking-wider text-slate-300">
                  {t.badge}
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
                {t.hero.titleLine1}{' '}
                <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                  {t.hero.titleLine2}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
                {t.hero.subtitle}
              </p>

              {/* Primary & Secondary Action Bar */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={askOnWhatsapp()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-300"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowUpRight className={`h-4 w-4 ${isRtl ? '-scale-x-100' : ''}`} />
                </a>

                <Link
                  href={t.hero.secondaryHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.07]"
                >
                  <span>{t.hero.secondaryCta}</span>
                </Link>

                <div className="flex items-center gap-2">
                  <a
                    href="https://wa.me/972538974802"
                    target="_blank"
                    rel="noreferrer"
                    title="WhatsApp: 053-897-48-02"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/20"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span className="font-mono text-xs">WhatsApp</span>
                  </a>
                  <a
                    href="https://t.me/neolines_digital"
                    target="_blank"
                    rel="noreferrer"
                    title="Telegram"
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3.5 text-sm font-medium text-cyan-300 transition hover:bg-cyan-500/20"
                  >
                    <Send className="h-4 w-4" />
                    <span className="font-mono text-xs">Telegram</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Next.js vs WordPress Benchmark Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-white/10 bg-[#0C101A]/90 p-6 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ms-2 font-mono text-xs text-slate-400">{t.hero.panel.file}</span>
                  </div>
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    {t.hero.panel.badge}
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-mono text-slate-400">{t.hero.panel.absentLabel}</span>
                      <span className="font-mono text-rose-400">{t.hero.panel.absentValue}</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/5">
                      <div className="h-full w-[28%] rounded-full bg-rose-500/70" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-mono text-emerald-300">{t.hero.panel.presentLabel}</span>
                      <span className="font-mono font-bold text-emerald-400">{t.hero.panel.presentValue}</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/5">
                      <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 font-mono text-xs">
                  {t.hero.panel.tiles.map((tile) => (
                    <div key={tile.label} className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                      <div className="text-[10px] text-slate-500">{tile.label}</div>
                      <div className="mt-1 flex items-center gap-1.5 font-semibold text-white">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{tile.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Proof Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md lg:grid-cols-4">
            {t.hero.metrics.map((m, idx) => (
              <div
                key={idx}
                className="flex flex-col border-white/10 px-2 lg:border-e lg:last:border-e-0"
              >
                <span className="font-mono text-2xl font-bold text-white sm:text-3xl">
                  {m.value}
                </span>
                <span className="mt-1 text-xs text-slate-400 sm:text-sm">{m.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ====================================================================
            BENTO GRID OF CORE ARCHITECTURAL CAPABILITIES
           ==================================================================== */}
        <section id="solutions" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              {t.bento.eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {t.bento.title}
            </h2>
            <p className="mt-4 text-base text-slate-400">{t.bento.subtitle}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {t.bento.items.map((item) => {
              const IconMap: Record<string, typeof Layers> = {
                visibility: Sparkles,
                aeo: MessageSquare,
                geo: Cpu,
                search: Search,
                research: LineChart,
              };
              const IconComponent = IconMap[item.id] || Layers;
              const className = `group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0F19]/90 p-7 transition-all duration-300 hover:border-emerald-400/40 hover:bg-[#0E1422] ${item.span}`;

              const card = (
                <>
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-300">
                        {item.tag}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors group-hover:border-emerald-400/30 group-hover:text-emerald-300">
                        <IconComponent className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <ul className="space-y-2">
                      {item.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              );

              return item.href ? (
                <Link key={item.id} href={item.href} className={className}>
                  {card}
                </Link>
              ) : (
                <div key={item.id} className={className}>
                  {card}
                </div>
              );
            })}
          </div>
        </section>

        {/* ====================================================================
            INTERACTIVE CASE STUDIES MATRIX WITH ARCHITECTURE DRAWER
           ==================================================================== */}
        <section id="cases" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
                {t.cases.eyebrow}
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                {t.cases.title}
              </h2>
              <p className="mt-3 text-base text-slate-400">{t.cases.subtitle}</p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {t.cases.filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    activeFilter === filter.id
                      ? 'bg-white text-slate-950 shadow-md'
                      : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Case Cards Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCases.map((project) => (
              <Link
                key={project.id}
                href={'path' in project && project.path ? project.path : locale === 'en' ? '/case-studies/' : `/${locale}/case-studies/`}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F19] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-500/10"
              >
                {project.coverUrl ? (
                  <img src={project.coverUrl} alt="" className="aspect-[16/10] w-full object-cover" />
                ) : null}
                <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-slate-400">
                    {project.categoryLabel}
                  </span>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                    {project.metric}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
                  {project.title}
                </h3>

                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-400">
                  {project.summary}
                </p>

                {/* Tech & Strategy Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tag, idx) => (
                    <span
                      key={idx}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold text-cyan-300">
                  <span>{t.cases.inspectBtn}</span>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${
                      isRtl ? 'rotate-180 group-hover:-translate-x-1' : ''
                    }`}
                  />
                </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ====================================================================
            TRANSPARENT ENGAGEMENT & MIGRATION TIERS
           ==================================================================== */}
        <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              {t.pricing.eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {t.pricing.title}
            </h2>
            <p className="mt-4 text-base text-slate-400">{t.pricing.subtitle}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {t.pricing.plans.map((plan, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-all ${
                  plan.highlighted
                    ? 'border-emerald-400/50 bg-gradient-to-b from-emerald-500/[0.09] to-[#0B0F19] shadow-2xl shadow-emerald-500/10'
                    : 'border-white/10 bg-[#0B0F19]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-wider ${
                        plan.highlighted
                          ? 'bg-emerald-400 text-slate-950'
                          : 'border border-white/10 bg-white/5 text-slate-300'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">{plan.name}</h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-mono text-3xl font-bold text-white">{plan.price}</span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-slate-400">{plan.period}</p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{plan.desc}</p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={askOnWhatsapp(plan.name)}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                    plan.highlighted
                      ? 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
                      : 'border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.09]'
                  }`}
                >
                  <span>{t.pricing.cta}</span>
                  <ArrowUpRight className={`h-4 w-4 ${isRtl ? '-scale-x-100' : ''}`} />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* ====================================================================
            INSIGHTS & VERIFIED GOOGLE CLIENT REVIEWS
           ==================================================================== */}
        <section id="insights" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
              {t.insights.eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {t.insights.title}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {articleItems.map((art, idx) => (
              <article
                key={idx}
                onClick={() => {
                  if (art.href) window.location.assign(art.href)
                  else window.location.assign(askOnWhatsapp(art.title))
                }}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F19] transition hover:border-indigo-400/40"
              >
                {art.coverUrl ? (
                  <img src={art.coverUrl} alt="" className="aspect-[16/10] w-full object-cover" />
                ) : null}
                <div className="p-6">
                <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span className="text-indigo-300">{art.tag}</span>
                  <span>{art.readTime}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug text-white group-hover:text-indigo-300">
                  {art.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{art.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Verified Google Reviews */}
        <section id="reviews" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
                {t.reviews.eyebrow}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                {t.reviews.title}
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs font-semibold text-amber-200">{t.reviews.ratingText}</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.reviews.items.map((rev, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0F19] p-6"
              >
                <div>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{`"${rev.text}"`}</p>
                </div>
                <div className="mt-6 border-t border-white/10 pt-3">
                  <div className="text-sm font-bold text-white">{rev.author}</div>
                  <div className="font-mono text-[11px] text-slate-400">{rev.role}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ====================================================================
          HIGH-CONVERSION FOOTER + ISRAELI ACCESSIBILITY COMPLIANCE
         ==================================================================== */}
      <footer className="relative z-10 mt-16 border-t border-white/10 bg-[#05070B]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          {/* Closing Conversion Banner */}
          <div className="rounded-3xl border border-emerald-400/25 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-indigo-500/10 p-8 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  {t.footer.ctaTitle}
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
                  {t.footer.ctaSubtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <a
                  href={askOnWhatsapp()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-300"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowUpRight className={`h-4 w-4 ${isRtl ? '-scale-x-100' : ''}`} />
                </a>
              </div>
            </div>
          </div>

          {/* Direct Contacts & Legal Row */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-semibold text-slate-300">{t.footer.directLabel}</span>
              <a
                href="tel:+972538974802"
                className="inline-flex items-center gap-1.5 font-mono text-white hover:text-emerald-300"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                <span dir="ltr">053-897-48-02</span>
              </a>
              <a
                href="tel:+972515974802"
                className="inline-flex items-center gap-1.5 font-mono text-white hover:text-emerald-300"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                <span dir="ltr">051-597-48-02</span>
              </a>
              <a
                href="https://wa.me/972538974802"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-emerald-400 hover:underline"
              >
                WhatsApp
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('neolines:open-a11y'))}
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
              >
                <Accessibility className="h-4 w-4 text-cyan-400" />
                <span>{t.footer.accessibility}</span>
              </button>
              <Link href={`/${locale}/privacy`} className="hover:text-white">{t.footer.privacy}</Link>
              <Link href={`/${locale}/accessibility`} className="hover:text-white">{t.footer.accessibility}</Link>
              <span>{t.footer.rights}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
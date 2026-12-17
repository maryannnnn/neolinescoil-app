'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Accessibility, Minus, Plus, RotateCcw, X } from 'lucide-react'

import { useA11y } from '@/components/a11y/AccessibilityProvider'
import { A11Y_COPY } from '@/i18n/a11y'
import type { Locale } from '@/i18n/config'

function ToggleRow({
  label,
  on,
  onToggle,
}: {
  label: string
  on: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      className={`flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-start text-xs font-medium transition ${
        on
          ? 'border-emerald-400 bg-emerald-500/20 text-white'
          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20'
      }`}
    >
      <span>{label}</span>
      <span className="font-mono text-[10px]">{on ? 'ON' : 'OFF'}</span>
    </button>
  )
}

function Stepper({
  label,
  value,
  max,
  decreaseLabel,
  increaseLabel,
  onDown,
  onUp,
}: {
  label: string
  value: number
  max: number
  decreaseLabel: string
  increaseLabel: string
  onDown: () => void
  onUp: () => void
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5">
      <div className="mb-2 text-xs font-medium text-slate-200">{label}</div>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          aria-label={`${decreaseLabel}: ${label}`}
          onClick={onDown}
          disabled={value === 0}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 text-white disabled:opacity-30"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <div className="flex flex-1 justify-center gap-1" aria-hidden>
          {Array.from({ length: max + 1 }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full ${i <= value ? 'bg-emerald-400' : 'bg-white/15'}`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label={`${increaseLabel}: ${label}`}
          onClick={onUp}
          disabled={value === max}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 text-white disabled:opacity-30"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}

export function AccessibilityPanel({ locale }: { locale: Locale }) {
  const t = A11Y_COPY[locale]
  const { state, setState, cycle, reset } = useA11y()
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const openPanel = () => setOpen(true)
    window.addEventListener('neolines:open-a11y', openPanel)
    return () => window.removeEventListener('neolines:open-a11y', openPanel)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return
      setOpen(false)
    }
    window.addEventListener('mousedown', onClick)
    return () => window.removeEventListener('mousedown', onClick)
  }, [open])

  useEffect(() => {
    if (!open || !panelRef.current) return
    const root = panelRef.current
    const focusables = Array.from(
      root.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
    ).filter((el) => !el.hasAttribute('disabled'))
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    first?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || focusables.length === 0) return
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="fixed bottom-5 end-5 z-[60] flex flex-col items-end gap-3">
      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${panelId}-title`}
          className="mega-panel w-[min(22rem,calc(100vw-1.5rem))] max-h-[min(32rem,calc(100vh-7rem))] overflow-y-auto rounded-2xl border border-white/15 bg-[#0C101A] p-4 shadow-2xl"
        >
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
            <h2 id={`${panelId}-title`} className="text-sm font-bold text-white">
              {t.title}
            </h2>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                buttonRef.current?.focus()
              }}
              aria-label={t.close}
              className="rounded-md p-1 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-2.5">
            <Stepper
              label={t.textSize}
              value={state.textScale}
              max={3}
              decreaseLabel={t.decrease}
              increaseLabel={t.increase}
              onDown={() => cycle('textScale', -1)}
              onUp={() => cycle('textScale', 1)}
            />
            <Stepper
              label={t.lineHeight}
              value={state.lineHeight}
              max={2}
              decreaseLabel={t.decrease}
              increaseLabel={t.increase}
              onDown={() => cycle('lineHeight', -1)}
              onUp={() => cycle('lineHeight', 1)}
            />
            <Stepper
              label={t.letterSpacing}
              value={state.letterSpacing}
              max={2}
              decreaseLabel={t.decrease}
              increaseLabel={t.increase}
              onDown={() => cycle('letterSpacing', -1)}
              onUp={() => cycle('letterSpacing', 1)}
            />
            <ToggleRow label={t.contrast} on={state.contrast} onToggle={() => setState({ contrast: !state.contrast })} />
            <ToggleRow label={t.invert} on={state.invert} onToggle={() => setState({ invert: !state.invert })} />
            <ToggleRow
              label={t.stopMotion}
              on={state.reduceMotion}
              onToggle={() => setState({ reduceMotion: !state.reduceMotion })}
            />
            <ToggleRow
              label={t.underline}
              on={state.underlineLinks}
              onToggle={() => setState({ underlineLinks: !state.underlineLinks })}
            />
            <ToggleRow
              label={t.highlight}
              on={state.highlightLinks}
              onToggle={() => setState({ highlightLinks: !state.highlightLinks })}
            />
            <ToggleRow
              label={t.readable}
              on={state.readable}
              onToggle={() => setState({ readable: !state.readable })}
            />
            <button
              type="button"
              onClick={reset}
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.reset}
            </button>
          </div>
        </div>
      )}
      <button
        ref={buttonRef}
        type="button"
        aria-label={t.open}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/40 bg-[#0E131F] text-cyan-300 shadow-lg shadow-cyan-900/30 transition hover:border-cyan-300 hover:text-white"
      >
        <Accessibility className="h-6 w-6" aria-hidden />
      </button>
    </div>
  )
}

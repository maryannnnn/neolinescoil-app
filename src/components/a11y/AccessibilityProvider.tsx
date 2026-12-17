'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const STORAGE_KEY = 'neolines-a11y'

export type A11yState = {
  textScale: 0 | 1 | 2 | 3
  lineHeight: 0 | 1 | 2
  letterSpacing: 0 | 1 | 2
  contrast: boolean
  invert: boolean
  reduceMotion: boolean
  underlineLinks: boolean
  highlightLinks: boolean
  readable: boolean
}

const DEFAULT_STATE: A11yState = {
  textScale: 0,
  lineHeight: 0,
  letterSpacing: 0,
  contrast: false,
  invert: false,
  reduceMotion: false,
  underlineLinks: false,
  highlightLinks: false,
  readable: false,
}

type A11yContextValue = {
  state: A11yState
  setState: (patch: Partial<A11yState>) => void
  cycle: (key: 'textScale' | 'lineHeight' | 'letterSpacing', dir: 1 | -1) => void
  reset: () => void
}

const A11yContext = createContext<A11yContextValue | null>(null)

function setFlag(root: HTMLElement, name: string, on: boolean) {
  if (on) root.setAttribute(name, '')
  else root.removeAttribute(name)
}

function applyToDocument(state: A11yState) {
  const root = document.documentElement
  if (state.textScale) root.setAttribute('data-a11y-text', String(state.textScale))
  else root.removeAttribute('data-a11y-text')
  if (state.lineHeight) root.setAttribute('data-a11y-line', String(state.lineHeight))
  else root.removeAttribute('data-a11y-line')
  if (state.letterSpacing) root.setAttribute('data-a11y-letter', String(state.letterSpacing))
  else root.removeAttribute('data-a11y-letter')
  setFlag(root, 'data-a11y-contrast', state.contrast)
  setFlag(root, 'data-a11y-invert', state.invert)
  setFlag(root, 'data-a11y-motion', state.reduceMotion)
  setFlag(root, 'data-a11y-underline', state.underlineLinks)
  setFlag(root, 'data-a11y-highlight', state.highlightLinks)
  setFlag(root, 'data-a11y-readable', state.readable)
}

function writeStorage(state: A11yState) {
  try {
    const isDefault = JSON.stringify(state) === JSON.stringify(DEFAULT_STATE)
    if (isDefault) localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* ignore */
  }
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [state, setStateRaw] = useState<A11yState>(DEFAULT_STATE)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed = { ...DEFAULT_STATE, ...JSON.parse(raw) } as A11yState
      setStateRaw(parsed)
      applyToDocument(parsed)
    } catch {
      /* ignore */
    }
  }, [])

  const persist = useCallback((next: A11yState) => {
    setStateRaw(next)
    applyToDocument(next)
    writeStorage(next)
  }, [])

  const setState = useCallback((patch: Partial<A11yState>) => {
    setStateRaw((prev) => {
      const next = { ...prev, ...patch }
      applyToDocument(next)
      writeStorage(next)
      return next
    })
  }, [])

  const cycle = useCallback((key: 'textScale' | 'lineHeight' | 'letterSpacing', dir: 1 | -1) => {
    const max = key === 'textScale' ? 3 : 2
    setStateRaw((prev) => {
      const nextValue = Math.min(max, Math.max(0, prev[key] + dir)) as A11yState[typeof key]
      const next = { ...prev, [key]: nextValue }
      applyToDocument(next)
      writeStorage(next)
      return next
    })
  }, [])

  const reset = useCallback(() => persist(DEFAULT_STATE), [persist])

  const value = useMemo(
    () => ({ state, setState, cycle, reset }),
    [state, setState, cycle, reset],
  )

  return <A11yContext.Provider value={value}>{children}</A11yContext.Provider>
}

export function useA11y() {
  const ctx = useContext(A11yContext)
  if (!ctx) throw new Error('useA11y must be used within AccessibilityProvider')
  return ctx
}

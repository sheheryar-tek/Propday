import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { useIsoLayoutEffect } from '../hooks/useIsoLayoutEffect'

const KEY = 'propday_cookie_consent_v1'

type Choice = { analytics: boolean; marketing: boolean }

type CookieApi = {
  hidden: boolean
  prefsOpen: boolean
  analytics: boolean
  marketing: boolean
  setAnalytics: (value: boolean) => void
  setMarketing: (value: boolean) => void
  accept: () => void
  reject: () => void
  manage: () => void
  saveChoices: () => void
  openSettings: () => void
}

const CookieContext = createContext<CookieApi | null>(null)

function read(): (Choice & { ts?: string }) | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) || 'null') as (Choice & { ts?: string }) | null
  } catch {
    return null
  }
}

function apply(choice: Choice | null) {
  document.documentElement.dataset.analytics = choice && choice.analytics ? 'on' : 'off'
}

function persist(choice: Choice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...choice, ts: new Date().toISOString() }))
  } catch {
    /* storage can be blocked; the banner still closes */
  }
}

export function CookieProvider({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(true)
  const [prefsOpen, setPrefsOpen] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useIsoLayoutEffect(() => {
    const stored = read()
    if (stored) {
      apply(stored)
      setAnalytics(!!stored.analytics)
      setMarketing(!!stored.marketing)
      setHidden(true)
    } else {
      setHidden(false)
    }
  }, [])

  const done = useCallback((choice: Choice) => {
    persist(choice)
    apply(choice)
    setAnalytics(choice.analytics)
    setMarketing(choice.marketing)
    setHidden(true)
  }, [])

  const show = useCallback((prefs: boolean) => {
    const stored = read() || { analytics: false, marketing: false }
    setAnalytics(!!stored.analytics)
    setMarketing(!!stored.marketing)
    setPrefsOpen(prefs)
    setHidden(false)
  }, [])

  const api = useMemo<CookieApi>(() => ({
    hidden,
    prefsOpen,
    analytics,
    marketing,
    setAnalytics,
    setMarketing,
    accept: () => done({ analytics: true, marketing: true }),
    reject: () => done({ analytics: false, marketing: false }),
    manage: () => show(true),
    saveChoices: () => done({ analytics, marketing }),
    openSettings: () => show(true),
  }), [hidden, prefsOpen, analytics, marketing, done, show])

  return <CookieContext.Provider value={api}>{children}</CookieContext.Provider>
}

export function useCookie() {
  const api = useContext(CookieContext)
  if (!api) throw new Error('useCookie must be used within CookieProvider')
  return api
}

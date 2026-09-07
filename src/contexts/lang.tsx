import { createContext, useContext, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export type Lang = 'pt' | 'en'

export interface Localized<T = string> {
  pt: T
  en: T
}

interface LangCtx {
  lang: Lang
  setLang: (lang: Lang) => void
  t: <T>(dict: Localized<T>) => T
  localizePath: (path: string) => string
}

const LangContext = createContext<LangCtx | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()

  const lang: Lang = location.pathname === '/en' || location.pathname.startsWith('/en/') ? 'en' : 'pt'

  const setLang = (newLang: Lang) => {
    let path = location.pathname
    if (lang === 'en') path = path.replace(/^\/en(\/|$)/, '/')
    if (newLang === 'en') path = '/en' + (path === '/' ? '' : path)
    navigate(path + location.search + location.hash)
  }

  function t<T>(dict: Localized<T>): T {
    return dict[lang]
  }

  const localizePath = (path: string): string => {
    if (lang === 'en') {
      if (path === '/') return '/en'
      return path.startsWith('/en') ? path : '/en' + path
    }
    return path.startsWith('/en/') ? path.replace(/^\/en/, '') : path
  }

  return (
    <LangContext.Provider value={{ lang, setLang, t, localizePath }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within LangProvider')
  return ctx
}

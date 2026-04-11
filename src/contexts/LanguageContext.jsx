import { createContext, useContext, useState, useEffect } from 'react'

export const LanguageContext = createContext({
  language: 'EN',
  setLanguage: () => {},
})

export function useLanguage() {
  return useContext(LanguageContext)
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem('gff_language')
      const valid = ['EN', 'FR', 'SW', 'ES', 'AR', 'PT']
      return valid.includes(saved) ? saved : 'EN'
    } catch {
      return 'EN'
    }
  })

  const setLanguage = (code) => {
    setLanguageState(code)
    try { localStorage.setItem('gff_language', code) } catch {}
  }

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase()
    document.documentElement.dir = language === 'AR' ? 'rtl' : 'ltr'
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

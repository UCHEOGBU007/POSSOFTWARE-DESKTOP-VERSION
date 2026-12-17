import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

import {
  isLanguage,
  translations,
  translateUiText,
  type Language,
  type TranslationKey,
} from "@/i18n/translations"

interface LanguageContextValue {
  language: Language

  setLanguage: (language: Language) => void

  t: (key: TranslationKey) => string

  tText: (source: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const LANGUAGE_STORAGE_KEY = "pos-language"

let activeLanguage: Language = "en"

function getInitialLanguage(): Language {
  const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)

  if (savedLanguage && isLanguage(savedLanguage)) {
    return savedLanguage
  }

  const browserLanguage = window.navigator.language.split("-")[0].toLowerCase()

  return isLanguage(browserLanguage) ? browserLanguage : "en"
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  activeLanguage = language

  useEffect(() => {
    document.documentElement.lang = language

    document.documentElement.dir = language === "ar" ? "rtl" : "ltr"

    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  }, [language])

  const value = useMemo(
    () => ({
      language,

      setLanguage,

      t: (key: TranslationKey) => translations[language][key],

      tText: (source: string) => translateUiText(language, source),
    }),

    [language],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function translateText(source: string): string {
  return translateUiText(activeLanguage, source)
}

export function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }

  return context
}

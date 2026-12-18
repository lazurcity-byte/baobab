import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'uk' | 'en';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
}

const STORAGE_KEY = 'baobab_site_lang_v1';

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'uk',
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'uk';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'uk') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'uk';
  });

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? 'Baobab — Preserving Your Family Universe'
        : 'Баобаб — Збереження вашого родинного всесвіту';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

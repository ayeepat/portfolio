import { createContext, useContext, useEffect, useState } from 'react';

/** @typedef {'ru' | 'en'} Language */
/** @typedef {{lang: Language, setLang: (language: Language) => void, t: (russian: string, english: string) => string}} LanguageSettings */

/** @type {import('react').Context<LanguageSettings | null>} */
const LanguageContext = createContext(null);
const languageKey = 'portfolio-language';

const metadata = {
  ru: {
    title: 'Александр Куперсмит | Вратарь',
    description: 'Александр Куперсмит, вратарь академии «Торпедо» Москва. Клубы, награды, фотографии с матчей и классическая музыка.',
  },
  en: {
    title: 'Alexander Coopersmith | Goalkeeper',
    description: 'Alexander Coopersmith, goalkeeper at Torpedo Moscow Academy. Career, honors, match photography and classical music.',
  },
};

/** @returns {Language} */
function preferredLanguage() {
  try {
    return localStorage.getItem(languageKey) === 'en' ? 'en' : 'ru';
  } catch {
    return 'ru';
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(preferredLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = metadata[lang].title;
    document.querySelector('meta[name="description"]')
      ?.setAttribute('content', metadata[lang].description);

    try {
      localStorage.setItem(languageKey, lang);
    } catch {
      // Language selection still works when storage is blocked.
    }
  }, [lang]);

  const t = (russian, english) => lang === 'ru' ? russian : english;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const language = useContext(LanguageContext);
  if (!language) throw new Error('LanguageProvider is required');
  return language;
}

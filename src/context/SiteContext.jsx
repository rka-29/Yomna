import { createContext, useContext, useEffect, useState } from 'react';

const titles = { ar: 'يومنا — وضوح ليومك', en: 'Yomna — Clarity for your day' };

function readStored(key, allowed, fallback) {
  try {
    const saved = window.localStorage.getItem(key);
    if (allowed.includes(saved)) return saved;
  } catch (e) {
    /* localStorage unavailable */
  }
  return fallback;
}

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [lang, setLang] = useState(() => readStored('yomna-lang', ['ar', 'en'], 'en'));
  const [theme, setTheme] = useState(() => readStored('yomna-theme', ['light', 'dark'], 'light'));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = titles[lang];
    try {
      window.localStorage.setItem('yomna-lang', lang);
    } catch (e) {
      /* ignore */
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('yomna-theme', theme);
    } catch (e) {
      /* ignore */
    }
  }, [theme]);

  const t = (ar, en) => (lang === 'ar' ? ar : en);
  const toggleLang = () => setLang((current) => (current === 'ar' ? 'en' : 'ar'));
  const toggleTheme = () => setTheme((current) => (current === 'light' ? 'dark' : 'light'));

  return (
    <SiteContext.Provider value={{ lang, theme, t, toggleLang, toggleTheme }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used within SiteProvider');
  return ctx;
}

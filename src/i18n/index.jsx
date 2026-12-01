import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as en from '../data/content';
import fr from '../data/content.fr';
import nl from '../data/content.nl';
import de from '../data/content.de';
import es from '../data/content.es';
import it from '../data/content.it';
import ui from './ui';

export const LANGS = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'it', label: 'Italiano', short: 'IT' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'nl', label: 'Nederlands', short: 'NL' },
  { code: 'es', label: 'Español', short: 'ES' },
];
const OVERRIDES = { fr, nl, de, es, it };
const STORAGE_KEY = 'lang';

/**
 * Deep-merges a translation over the English content.
 * Strings replace strings; arrays merge item by item (so a translation only
 * needs the text fields, and URLs/images stay shared). Missing entries fall
 * back to English.
 */
function merge(base, over) {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base)) {
    if (!Array.isArray(over)) return base;
    return base.map((item, i) => merge(item, over[i]));
  }
  if (base && typeof base === 'object') {
    const out = { ...base };
    for (const k of Object.keys(over)) out[k] = merge(base[k], over[k]);
    return out;
  }
  return typeof over === typeof base || base === undefined ? over : base;
}

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && LANGS.some((l) => l.code === saved)) return saved;
  } catch { /* storage unavailable */ }
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return LANGS.some((l) => l.code === nav) ? nav : 'en';
}

const LangContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  const setLang = (code) => {
    setLangState(code);
    try { localStorage.setItem(STORAGE_KEY, code); } catch { /* ignore */ }
  };

  // Language of the page for screen readers and hyphenation (WCAG 3.1.1)
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const value = useMemo(() => {
    const content = lang === 'en' ? en : merge(en, OVERRIDES[lang]);
    const dict = { ...ui.en, ...(ui[lang] || {}) };
    // t('key', { n: 3 }) → string with {n} filled in
    const t = (key, vars) => {
      let s = dict[key] ?? ui.en[key] ?? key;
      if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
      return s;
    };
    return { lang, setLang, t, c: content };
  }, [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

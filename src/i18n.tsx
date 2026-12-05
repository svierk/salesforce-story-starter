import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

/**
 * Stories are bilingual. English is the primary language: every text has an
 * English version, German is optional and falls back to English. Add a
 * language by adding it to `locales` and to `ui` below.
 */
export const locales = ['en', 'de'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** A text (or any value) per language - English required, the others optional. */
export type Localized<T = string> = { en: T; de?: T };

export const localize = <T,>(value: Localized<T>, locale: Locale): T => value[locale] ?? value.en;

/** Strings of the shell and the kit. Every language is required so the UI never mixes them. */
const ui = {
  en: {
    allStories: 'All stories',
    chapters: 'chapters',
    language: 'Language',
    print: 'PDF',
    printHint: 'Print or save as PDF',
    sources: 'Sources',
    accessed: 'accessed',
    illustrative: 'Illustrative values',
    fictitious: 'Fictitious sample data',
    start: 'Start',
    next: 'Next',
    again: 'Try again',
    result: 'Your result',
    perfect: 'Perfect - all correct.',
    good: 'Good - have another look at the ones you missed.',
    answer: 'Answer',
    done: 'done',
    all: 'All',
    before: 'Before',
    after: 'After',
    training: 'Training',
    pov: 'Point of view',
    bid: 'Bid',
    preRead: 'Pre-read'
  },
  de: {
    allStories: 'Alle Stories',
    chapters: 'Kapitel',
    language: 'Sprache',
    print: 'PDF',
    printHint: 'Drucken oder als PDF speichern',
    sources: 'Quellen',
    accessed: 'abgerufen',
    illustrative: 'Illustrative Werte',
    fictitious: 'Fiktive Beispieldaten',
    start: 'Los geht’s',
    next: 'Weiter',
    again: 'Noch einmal',
    result: 'Dein Ergebnis',
    perfect: 'Perfekt - alles richtig.',
    good: 'Gut - schau dir die verpassten Fragen noch einmal an.',
    answer: 'Antwort',
    done: 'erledigt',
    all: 'Alle',
    before: 'Vorher',
    after: 'Nachher',
    training: 'Training',
    pov: 'Point of View',
    bid: 'Angebot',
    preRead: 'Pre-Read'
  }
} satisfies Record<Locale, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];

const STORAGE_KEY = 'locale';
const isLocale = (value: unknown): value is Locale => locales.includes(value as Locale);

/** ?lang=de in the URL, then the last choice, then the browser language - English when in doubt. */
function initialLocale(): Locale {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (isLocale(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // storage blocked, e.g. in a file:// export with strict settings
  }
  const browser = navigator.language.toLowerCase().slice(0, 2);
  return isLocale(browser) ? browser : defaultLocale;
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** UI string of the shell and the kit. */
  t: (key: UiKey) => string;
  /** Story content in the current language, English as fallback. */
  l: <T>(value: Localized<T>) => T;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState(initialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // see initialLocale
    }
  }, [locale]);

  const value: LocaleContextValue = {
    locale,
    setLocale,
    t: (key) => ui[locale][key],
    l: (value) => localize(value, locale)
  };
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale needs a LocaleProvider');
  return context;
}

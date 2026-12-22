import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  LOCALES,
  STORAGE_KEY,
  type Locale,
  type Messages,
} from "./types";
import { I18nContext, type I18nValue } from "./context";
import en from "./locales/en";

/** English is bundled because it is what the server renders; the rest load on demand. */
const loaders: Record<Locale, () => Promise<Messages>> = {
  en: () => Promise.resolve(en),
  ja: () => import("./locales/ja").then((m) => m.default),
  "zh-CN": () => import("./locales/zh-CN").then((m) => m.default),
  ms: () => import("./locales/ms").then((m) => m.default),
  "pt-BR": () => import("./locales/pt-BR").then((m) => m.default),
  de: () => import("./locales/de").then((m) => m.default),
};

function detectLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const match = LOCALES.find((code) => code === stored);
    if (match) return match;
  } catch {
    /* storage can be blocked */
  }
  for (const tag of navigator.languages) {
    const language = tag.split("-")[0];
    const match = LOCALES.find((code) => code.split("-")[0] === language);
    if (match) return match;
  }
  return DEFAULT_LOCALE;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [{ locale, t }, setCatalog] = useState({ locale: DEFAULT_LOCALE, t: en });
  const requested = useRef<Locale>(DEFAULT_LOCALE);

  const load = useCallback(async (next: Locale) => {
    requested.current = next;
    try {
      const messages = await loaders[next]();
      // Drop the result if another language was picked while this one loaded.
      if (requested.current === next) setCatalog({ locale: next, t: messages });
    } catch (error) {
      // Offline or stale deploy: stay in the current language.
      console.warn(`Could not load the ${next} text`, error);
    }
  }, []);

  useEffect(() => {
    const detected = detectLocale();
    if (detected !== DEFAULT_LOCALE) void load(detected);
  }, [load]);

  useEffect(() => {
    document.documentElement.lang = LOCALE_META[locale].htmlLang;
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage can be blocked */
      }
      void load(next);
    },
    [load],
  );

  const value = useMemo<I18nValue>(
    () => ({ locale, setLocale, t, meta: LOCALE_META[locale], locales: LOCALES }),
    [locale, setLocale, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

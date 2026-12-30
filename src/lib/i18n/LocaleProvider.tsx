"use client";

// SPEEDY TL – Redesign v12: Sprach-Umschalter (Kundenwunsch: "erstelle
// auch ein sprach switscher zwischen arabisch englisch und francais").
// Bewusst KEIN next-intl/`app/[locale]/`-Routing (hätte eine komplette
// Umstrukturierung aller Routen bedeutet) – stattdessen ein einfacher
// Client-Context, der das Wörterbuch aus translations.ts nach `localStorage`-
// Präferenz auswählt. Trade-off: ein ganz kurzes Aufblitzen der
// Standardsprache (Französisch) beim ersten Laden ist möglich, bevor der
// Client hydriert und die gespeicherte Sprache anwendet – für eine reine
// Client-Seite ohne SEO-kritische Mehrsprachigkeit ein vertretbarer
// Kompromiss (gleiches Muster wie ThemeProvider.tsx).
//
// Setzt zusätzlich `dir="rtl"`/`lang="ar"` auf `<html>`, sobald Arabisch
// aktiv ist – für korrekten Textfluss/Layout-Spiegelung.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { DEMO } from "@/lib/demo";
import { translations, RTL_LOCALES, type Locale } from "./translations";

const STORAGE_KEY = "speedy-locale";

type Translations = (typeof translations)["fr"];

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
  dir: "ltr" | "rtl";
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "fr" || stored === "en" || stored === "ar") {
      setLocaleState(stored);
    } else if (DEMO) {
      // Die Vorschau sehen vor allem Leute ohne Französisch.
      const browser = navigator.language.slice(0, 2);
      setLocaleState(browser === "fr" || browser === "ar" ? browser : "en");
    }
  }, []);

  useEffect(() => {
    const isRtl = RTL_LOCALES.includes(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const isRtl = RTL_LOCALES.includes(locale);

  return (
    <LocaleContext.Provider
      value={{ locale, setLocale, t: translations[locale], dir: isRtl ? "rtl" : "ltr" }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}

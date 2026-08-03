"use client";

// SPEEDY TL – Redesign v11: Hell/Dunkel-Umschalter (Kundenwunsch: "erstelle
// ein switscher button im header mit hell und dunkle"). Persistiert die
// Wahl in localStorage; Standard bleibt DUNKEL (nicht `prefers-color-
// scheme`), weil das dunkle Theme die bewusst gewählte Haupt-Markenidentität
// ist ("der Kunde will jetzt dunkel/premium") – Hell ist ein Zusatzangebot,
// kein automatischer Systemwert.
//
// Setzt `data-theme` auf `<html>`; globals-tokens.css definiert für
// `[data-theme="light"]` einen kompletten Satz Ersatzwerte für dieselben
// CSS-Variablen, auf die tailwind.config.ts' Farb-Tokens verweisen – dadurch
// müssen einzelne Komponenten NICHT geändert werden, jede bestehende
// `bg-surface`/`text-text-primary`/`.glass`-Nutzung färbt sich automatisch
// um.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "speedy-theme";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Startwert "dark", damit Server- und erster Client-Render (vor dem
  // Auslesen von localStorage) identisch sind (kein Hydration-Mismatch) –
  // das no-flash-Inline-Script in layout.tsx setzt `data-theme` auf <html>
  // bereits VOR dem ersten Paint, dieser State holt nur nach, damit
  // `toggleTheme()` danach konsistent damit weiterarbeitet.
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
    } else {
      const current = document.documentElement.getAttribute("data-theme");
      if (current === "light") setTheme("light");
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

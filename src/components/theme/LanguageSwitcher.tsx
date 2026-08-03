"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, Check } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { LOCALE_LABELS, type Locale } from "@/lib/i18n/translations";

const LOCALES: Locale[] = ["fr", "en", "ar"];

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={t.language.label}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface/40 px-3 text-xs font-semibold uppercase tracking-wide text-text-secondary transition-colors hover:border-gold-500 hover:text-gold-400"
      >
        <Globe size={14} />
        {locale}
      </button>

      {open && (
        <ul
          role="listbox"
          className="glass-strong absolute end-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-card p-1.5"
        >
          {LOCALES.map((code) => (
            <li key={code}>
              <button
                type="button"
                role="option"
                aria-selected={locale === code}
                onClick={() => {
                  setLocale(code);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
              >
                {LOCALE_LABELS[code]}
                {locale === code && <Check size={14} className="text-gold-500" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

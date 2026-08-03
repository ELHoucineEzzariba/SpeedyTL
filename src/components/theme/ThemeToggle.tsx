"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/theme/ThemeProvider";
import { useLocale } from "@/lib/i18n/LocaleProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLocale();
  const isLight = theme === "light";
  const label = isLight ? t.theme.toDark : t.theme.toLight;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface/40 text-text-secondary transition-colors hover:border-gold-500 hover:text-gold-400"
    >
      {isLight ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}

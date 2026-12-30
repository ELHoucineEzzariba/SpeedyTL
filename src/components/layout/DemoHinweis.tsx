"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";

export function DemoHinweis() {
  const { t } = useLocale();
  return (
    <p className="relative z-50 bg-gold-500 px-4 py-2 text-center text-sm font-medium text-navy-950">
      {t.demo.notice}{" "}
      <a className="whitespace-nowrap underline underline-offset-2" href="https://ezzariba.com">
        ezzariba.com
      </a>
    </p>
  );
}

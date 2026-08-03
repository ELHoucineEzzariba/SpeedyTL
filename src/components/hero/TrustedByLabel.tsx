"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";

export function TrustedByLabel() {
  const { t } = useLocale();
  return (
    <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.25em] text-text-muted">
      {t.hero.trustedBy}
    </p>
  );
}

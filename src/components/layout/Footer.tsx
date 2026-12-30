"use client";

import Image from "next/image";
import { UI_ICON } from "@/lib/ui/icons";
import {
  COMPANY_ADDRESS,
  COMPANY_PHONE_LANDLINE,
  COMPANY_EMAIL,
} from "@/content/company";
import { useLocale } from "@/lib/i18n/LocaleProvider";

// SPEEDY TL – Footer.tsx v3: dunkler, ruhiger Abschluss, jetzt als
// `.glass-strong`-Fläche (globals.css, Redesign v3) statt flachem
// `bg-navy-950` – konsistent mit Header/Hero im sitweiten Glassmorphism-
// Theme. Redesign v10: echte Kontaktdaten (content/company.ts) statt
// Platzhalter. Redesign v12: Texte kommen jetzt aus useLocale().

export function Footer() {
  const { t } = useLocale();

  const navLinks = [
    { href: "#apropos", label: t.nav.about },
    { href: "#reseau", label: t.nav.expertise },
    { href: "#process", label: t.nav.process },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="glass-strong">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/brand/logo-mark-gold.png"
                alt="SPEEDY TL"
                width={28}
                height={28}
                className="h-7 w-7"
              />
              <span className="font-sans text-base font-semibold tracking-tight text-text-primary">
                SPEEDY TL
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-secondary">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
              {t.footer.navLabel}
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
              {t.footer.contactLabel}
            </p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-text-secondary">
              {!COMPANY_PHONE_LANDLINE && <span>{COMPANY_ADDRESS}</span>}
              {COMPANY_PHONE_LANDLINE && (
              <a
                href={`tel:${COMPANY_PHONE_LANDLINE.replace(/\s/g, "")}`}
                className="flex items-center gap-2.5 transition-colors hover:text-gold-400"
              >
                <UI_ICON.phone size={16} className="text-gold-500" />
                {COMPANY_PHONE_LANDLINE}
              </a>
              )}
              {COMPANY_EMAIL && (
              <a
                href={`mailto:${COMPANY_EMAIL}`}
                className="flex items-center gap-2.5 transition-colors hover:text-gold-400"
              >
                <UI_ICON.mail size={16} className="text-gold-500" />
                {COMPANY_EMAIL}
              </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 h-px w-full bg-gold-line" aria-hidden />

        <p className="mt-8 text-xs text-text-muted">
          &copy; {new Date().getFullYear()} {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}

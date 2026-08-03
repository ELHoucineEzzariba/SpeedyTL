"use client";

// SPEEDY TL – Header.tsx v3: startet transparent über dem dunklen Hero,
// wird beim Scrollen zur `.glass-strong`-Leiste (Redesign v3: durchgehendes
// Glassmorphism-Theme, `globals.css`) statt einer durchgehend soliden Leiste.
// Verwendet die Gold-Variante des Logomarks (`logo-mark-gold.png`) statt der
// Navy-Variante – ein Navy-Icon wäre auf dem jetzt dunklen Hintergrund kaum
// sichtbar. Redesign v12: Texte kommen jetzt aus useLocale() statt fest
// verdrahtetem Französisch (Sprach-Umschalter).

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { LanguageSwitcher } from "@/components/theme/LanguageSwitcher";
import { useLocale } from "@/lib/i18n/LocaleProvider";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLocale();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#apropos", label: t.nav.about },
    { href: "#reseau", label: t.nav.expertise },
    { href: "#process", label: t.nav.process },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled ? "glass-strong" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:h-20">
        <a href="#top" className="flex items-center gap-2.5">
          <Image
            src="/images/brand/logo-mark-gold.png"
            alt="SPEEDY TL"
            width={32}
            height={32}
            className="h-8 w-8"
            priority
          />
          <span className="font-sans text-lg font-semibold tracking-tight text-text-primary">
            SPEEDY TL
          </span>
        </a>
        <nav className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-gold-400"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <ThemeToggle />
          <a
            href="#contact"
            className="group hidden items-center gap-2 rounded-chip bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-gold-glow transition-all hover:scale-[1.02] hover:bg-gold-400 active:scale-[0.98] sm:inline-flex"
          >
            {t.nav.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </header>
  );
}

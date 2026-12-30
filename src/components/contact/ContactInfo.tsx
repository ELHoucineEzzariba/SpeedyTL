"use client";

// SPEEDY TL – linke Spalte der Kontakt-Sektion: animierter Intro-Text +
// "Nos coordonnées" (echte Firmendaten aus content/company.ts). Die
// eingebettete Karte wurde wieder entfernt (Kundenwunsch, siehe
// content/company.ts).

import { motion } from "framer-motion";
import { MapPin, Phone, Smartphone, Mail } from "lucide-react";
import {
  COMPANY_ADDRESS,
  COMPANY_PHONE_LANDLINE,
  COMPANY_PHONE_MOBILE,
  COMPANY_EMAIL,
} from "@/content/company";
import { useLocale } from "@/lib/i18n/LocaleProvider";

export function ContactInfo() {
  const { t } = useLocale();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-60px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="badge-chip inline-flex items-center rounded-full px-3 py-1.5 backdrop-blur-md">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-500 sm:text-xs">
          {t.contact.badge}
        </span>
      </div>
      <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
        {t.contact.heading}
      </h2>
      <p className="mt-3 text-text-secondary">{t.contact.paragraph}</p>

      <div className="mt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
          {t.contact.coordonneesLabel}
        </p>
        <ul className="mt-4 flex flex-col gap-3.5 text-sm text-text-secondary">
          <li className="flex items-start gap-3">
            <MapPin size={18} className="mt-0.5 shrink-0 text-gold-500" />
            <span>{COMPANY_ADDRESS}</span>
          </li>
          {COMPANY_PHONE_LANDLINE && (
          <li>
            <a
              href={`tel:${COMPANY_PHONE_LANDLINE.replace(/\s/g, "")}`}
              className="flex items-center gap-3 transition-colors hover:text-gold-400"
            >
              <Phone size={18} className="shrink-0 text-gold-500" />
              {COMPANY_PHONE_LANDLINE}
            </a>
          </li>
          )}
          {COMPANY_PHONE_MOBILE && (
          <li>
            <a
              href={`tel:${COMPANY_PHONE_MOBILE.replace(/\s/g, "")}`}
              className="flex items-center gap-3 transition-colors hover:text-gold-400"
            >
              <Smartphone size={18} className="shrink-0 text-gold-500" />
              {COMPANY_PHONE_MOBILE}
            </a>
          </li>
          )}
          {COMPANY_EMAIL && (
          <li>
            <a
              href={`mailto:${COMPANY_EMAIL}`}
              className="flex items-center gap-3 transition-colors hover:text-gold-400"
            >
              <Mail size={18} className="shrink-0 text-gold-500" />
              {COMPANY_EMAIL}
            </a>
          </li>
          )}
        </ul>
      </div>
    </motion.div>
  );
}

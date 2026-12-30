"use client";

// SPEEDY TL – Redesign v8: verschmolzene "Notre expertise"-Sektion
// (ersetzt sowohl die frühere "Nos services"-Sektion in page.tsx als auch
// das alte CoverageMap.tsx) – Kundenwunsch: Titel + Text, darunter die Karte
// GANZ ALLEIN (keine Karten-Box, kein Rahmen – nur die Grafik selbst auf dem
// Sektions-Hintergrund), darunter ein Raster mit den 6 Stärken-Karten aus
// dem Referenzbild, zum Schluss eine Kontakt-CTA-Leiste.
//
// `map2.png` (statt der zuvor zugeschnittenen map-cropped.png) ist ein
// bereits freigestelltes PNG mit transparentem Hintergrund – kann direkt
// ohne Zuschnitt/Maske auf den Navy-Sektionshintergrund gelegt werden.
//
// Redesign v9: "use client" + framer-motion Scroll-Reveal. Redesign v12:
// Texte kommen jetzt aus useLocale() statt fest verdrahtetem Französisch.

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Truck,
  Clock,
  User,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  Phone,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { EXPERTISE_ICON_KEYS } from "@/content/expertise";
import { useLocale } from "@/lib/i18n/LocaleProvider";

const EXPERTISE_ICON: Record<string, LucideIcon> = {
  truck: Truck,
  clock: Clock,
  user: User,
  network: MapPin,
  shield: ShieldCheck,
  flexible: SlidersHorizontal,
};

export function ExpertiseSection() {
  const { t } = useLocale();

  return (
    <section id="reseau" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[380px_1fr] lg:items-center lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="badge-chip inline-flex items-center rounded-full px-3 py-1.5 backdrop-blur-md">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-500 sm:text-xs">
              {t.expertise.badge}
            </span>
          </div>

          <h2 className="mt-4 font-sans text-3xl font-semibold tracking-tight leading-tight text-text-primary sm:text-4xl">
            {t.expertise.headingPrefix}{" "}
            <span className="text-gold-500">{t.expertise.headingHighlight}</span>
          </h2>
          <span className="mt-4 block h-px w-14 bg-gold-500" aria-hidden />

          <p className="mt-5 text-text-secondary">
            {t.expertise.paragraphPrefix}{" "}
            <span className="font-medium text-text-primary">
              {t.expertise.paragraphHighlight}
            </span>
          </p>
        </motion.div>

        {/* Karte GANZ ALLEIN: bewusst kein Rahmen/Glass-Panel drumherum
            (Kundenwunsch "map allein komplett") – map2.png ist bereits
            freigestellt und liegt direkt auf dem Sektionshintergrund. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <Image
            src="/images/map2.webp"
            alt={t.expertise.mapAlt}
            width={612}
            height={408}
            className="h-auto w-full"
          />
        </motion.div>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.expertise.items.map((item, index) => {
          const Icon = EXPERTISE_ICON[EXPERTISE_ICON_KEYS[index]];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="group glass rounded-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-gold-glow"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-gold-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-navy-950">
                <Icon size={22} strokeWidth={2} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-text-primary">
                {item.title}
              </h3>
              <span className="mt-1.5 block h-0.5 w-8 bg-gold-500" aria-hidden />
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="glass mt-10 flex flex-col items-center gap-6 rounded-card p-6 text-center sm:flex-row sm:justify-between sm:p-8 sm:text-left"
      >
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border-strong text-gold-500">
            <Phone size={20} />
          </span>
          <div>
            <p className="font-semibold text-text-primary">{t.expertise.ctaTitle}</p>
            <p className="text-sm text-text-secondary">{t.expertise.ctaSubtitle}</p>
          </div>
        </div>
        <a
          href="#contact"
          className="group inline-flex shrink-0 items-center gap-2 rounded-chip bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 shadow-gold-glow transition-all hover:scale-[1.02] hover:bg-gold-400 active:scale-[0.98]"
        >
          {t.expertise.ctaButton}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </motion.div>
    </section>
  );
}

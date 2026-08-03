"use client";

// SPEEDY TL – Redesign v9: ersetzt die frühere Testimonials-Sektion (auf
// Kundenwunsch komplett entfernt) durch eine "À propos"-Sektion – drei
// vom Kunden wörtlich vorgegebene Textblöcke (Qui sommes-nous / Notre
// Histoire / Notre Engagement). Sitzt bewusst VOR ExpertiseSection
// ("diese section soll über notreexpertiss sein"), direkt nach den
// Kennzahlen. Gleiches Karten-/Animations-Muster wie ExpertiseSection.tsx
// (Glass-Karte, Icon-Kreis, Gold-Unterstrich, gestaffelter Scroll-Reveal).

import { motion } from "framer-motion";
import { Building2, History, HeartHandshake, type LucideIcon } from "lucide-react";
import { ABOUT_ICON_KEYS } from "@/content/about";
import { useLocale } from "@/lib/i18n/LocaleProvider";

const ABOUT_ICON: Record<string, LucideIcon> = {
  identity: Building2,
  history: History,
  commitment: HeartHandshake,
};

export function AboutSection() {
  const { t } = useLocale();

  return (
    <section id="apropos" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center"
      >
        <div className="badge-chip inline-flex items-center rounded-full px-3 py-1.5 backdrop-blur-md">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-500 sm:text-xs">
            {t.about.badge}
          </span>
        </div>
        <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
          {t.about.heading}
        </h2>
      </motion.div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {t.about.items.map((item, index) => {
          const Icon = ABOUT_ICON[ABOUT_ICON_KEYS[index]];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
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
    </section>
  );
}

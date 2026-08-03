"use client";

// SPEEDY TL – ProcessSteps.tsx v3: Anfrage → Abholung → Transport →
// Zustellung, mit durchgehender Gold-Timeline-Linie (Desktop) statt vier
// isolierter Karten – macht den "Prozess"-Gedanken visuell greifbarer. Die
// Icon-Kreise nutzen jetzt `.glass` (globals.css, Redesign v3) statt eines
// flachen `bg-navy-900`. Redesign v12: Texte kommen jetzt aus useLocale().

import { motion } from "framer-motion";
import { PROCESS_ICON_KEYS } from "@/content/process";
import { PROCESS_ICON } from "@/lib/ui/icons";
import { useLocale } from "@/lib/i18n/LocaleProvider";

export function ProcessSteps() {
  const { t } = useLocale();

  return (
    <section id="process" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <div className="badge-chip inline-flex items-center rounded-full px-3 py-1.5 backdrop-blur-md">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-500 sm:text-xs">
            {t.process.badge}
          </span>
        </div>
        <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
          {t.process.heading}
        </h2>
        <p className="mt-3 text-text-secondary">{t.process.paragraph}</p>
      </div>

      <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {/* Durchgehende Timeline-Linie, nur ab lg sichtbar (auf Mobile/Tablet
            würde sie den Stack visuell durchschneiden statt verbinden). */}
        <div
          aria-hidden
          className="absolute left-0 right-0 top-6 hidden h-px bg-gold-line lg:block"
        />

        {t.process.steps.map((step, index) => {
          const Icon = PROCESS_ICON[PROCESS_ICON_KEYS[index]];
          return (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col items-start"
            >
              <div className="glass relative z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-full text-gold-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-navy-950">
                <Icon size={22} strokeWidth={2} />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wide text-gold-500">
                {t.process.stepLabel} {index + 1}
              </span>
              <h3 className="mt-1 text-lg font-semibold text-text-primary">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {step.description}
              </p>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}

"use client";

// SPEEDY TL – StatsSection.tsx v3: große Zahlen zählen beim Scrollen hoch
// (CountUp) statt nur einzublenden – zusätzliches Premium-Detail. Redesign
// v3: die Zahlenreihe sitzt jetzt in einem `.glass`-Panel (globals.css)
// statt einer flachen, vollflächigen Navy-Sektion – konsistent mit dem
// sitweiten Glassmorphism-Theme.

import { motion } from "framer-motion";
import { STATS } from "@/content/stats";
import { CountUp } from "./CountUp";
import { useLocale } from "@/lib/i18n/LocaleProvider";

export function StatsSection() {
  const { t } = useLocale();

  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="glass grid grid-cols-2 gap-8 rounded-card p-8 sm:grid-cols-4 sm:p-10">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="text-center"
            >
              <p className="font-sans text-3xl font-bold tracking-tight text-gold-400 sm:text-4xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-text-secondary">{t.stats[stat.key]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

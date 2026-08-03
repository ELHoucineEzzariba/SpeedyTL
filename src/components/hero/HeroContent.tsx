"use client";

// SPEEDY TL – HeroContent.tsx v3: Firmenname, Claim, zwei CTAs, liegt über
// der 3D-Szene. Redesign v3: der gesamte Textblock sitzt jetzt in einer
// `.glass`-Karte (globals.css) statt frei auf dem Hintergrund zu schweben –
// konsistent mit dem sitweiten Glassmorphism-Theme und nebenbei ein
// Lesbarkeits-Gewinn, weil die Aurora-Flecken im Hintergrund sonst direkt
// hinter dem Text durchscheinen könnten.

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function HeroContent() {
  const { t, dir } = useLocale();

  return (
    <div
      dir={dir}
      className="glass flex h-full flex-col justify-center gap-6 rounded-card p-7 sm:p-9"
    >
      <motion.div
        initial="hidden"
        animate="show"
        custom={0}
        variants={fadeUp}
        className="badge-chip inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 backdrop-blur-md"
      >
        <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-gold-400 sm:text-xs">
          {t.hero.badge}
          <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
        </span>
      </motion.div>

      <motion.h1
        initial="hidden"
        animate="show"
        custom={0.08}
        variants={fadeUp}
        className="font-sans text-4xl font-semibold leading-[1.05] tracking-tighter text-text-primary sm:text-5xl lg:text-6xl"
      >
        {t.hero.headingLine1}{" "}
        <span className="bg-gold-text bg-clip-text text-transparent">{t.hero.headingLine2}</span>
      </motion.h1>

      <motion.p
        initial="hidden"
        animate="show"
        custom={0.16}
        variants={fadeUp}
        className="max-w-md text-base leading-relaxed text-text-secondary"
      >
        {t.hero.paragraph}
      </motion.p>

      <motion.div
        initial="hidden"
        animate="show"
        custom={0.24}
        variants={fadeUp}
        className="flex flex-wrap gap-4"
      >
        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-chip bg-gold-500 px-7 py-3 text-sm font-semibold text-navy-950 shadow-gold-glow transition-all hover:scale-[1.02] hover:bg-gold-400 active:scale-[0.98]"
        >
          {t.hero.ctaPrimary}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
        <a
          href="#reseau"
          className="rounded-chip border border-border-strong px-7 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-gold-500 hover:text-gold-400"
        >
          {t.hero.ctaSecondary}
        </a>
      </motion.div>
    </div>
  );
}

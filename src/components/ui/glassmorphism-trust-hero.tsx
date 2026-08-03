"use client";

import React from "react";
import {
  ArrowRight,
  Play,
  Target,
  Crown,
  Star,
  // Brand Icons
  Hexagon,
  Triangle,
  Command,
  Ghost,
  Gem,
  Cpu,
} from "lucide-react";

// SPEEDY TL – shadcn-style UI-Primitive, integriert aus einem extern
// gelieferten Komponenten-Snippet ("glassmorphism-trust-hero"). Auf
// Kundenwunsch ("komplett umstyling nur farben bleiben navy gold") 1:1 in
// Struktur/Layout/Typografie übernommen, aber jede zinc/white/yellow-Farbe
// auf die bestehenden Royal-Navy/Gold-Tokens aus tailwind.config.ts
// gemappt, statt eine zweite, abweichende Farbwelt einzuführen:
//   bg-zinc-950        → bg-navy-950
//   text-white          → text-text-primary
//   text-zinc-400/500    → text-text-secondary / text-text-muted
//   border-white/10 + bg-white/5 + backdrop-blur → .glass (bestehende Utility,
//     schon strukturell dasselbe Rezept, nur mit Navy- statt Weiß-Tönung)
//   text-yellow-400/500  → text-gold-500
//   bg-white (CTA)       → bg-gold-500 (text-navy-950), wie HeroContent.tsx
// Bleibt bewusst eine eigenständige UI-Komponente (nicht auf der Startseite
// verdrahtet) – die bestehende 3D-LKW-Hero (Hero3DScene.tsx) bleibt der
// tatsächliche Seiteninhalt, siehe demo.tsx für eine isolierte Vorschau.

const CLIENTS = [
  { name: "Acme Corp", icon: Hexagon },
  { name: "Quantum", icon: Triangle },
  { name: "Command+Z", icon: Command },
  { name: "Phantom", icon: Ghost },
  { name: "Ruby", icon: Gem },
  { name: "Chipset", icon: Cpu },
];

const StatItem = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col items-center justify-center transition-transform hover:-translate-y-1 cursor-default">
    <span className="text-xl font-bold text-text-primary sm:text-2xl">{value}</span>
    <span className="text-[10px] uppercase tracking-wider text-text-muted font-medium sm:text-xs">
      {label}
    </span>
  </div>
);

export default function HeroSection() {
  return (
    <div className="relative w-full bg-navy-950 text-text-primary overflow-hidden font-sans">
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-fade-in {
          animation: fadeSlideIn 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
      `}</style>

      {/* Hintergrundbild mit Gradient-Maske */}
      <div
        className="absolute inset-0 z-0 bg-[url(https://images.unsplash.com/photo-1516382799247-87df95d790b7?w=1600&q=80)] bg-cover bg-center opacity-30"
        style={{
          maskImage: "linear-gradient(180deg, transparent, black 0%, black 70%, transparent)",
          WebkitMaskImage:
            "linear-gradient(180deg, transparent, black 0%, black 70%, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-12 sm:px-6 md:pt-32 md:pb-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-start">
          {/* --- LEFT COLUMN --- */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 pt-8">
            <div className="animate-fade-in delay-100">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-navy-700/40 px-3 py-1.5 backdrop-blur-md transition-colors hover:bg-navy-700/60">
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-text-secondary flex items-center gap-2">
                  Expert logistique — Royaume du Maroc
                  <Star className="w-3.5 h-3.5 text-gold-500 fill-gold-500" />
                </span>
              </div>
            </div>

            <h1
              className="animate-fade-in delay-200 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-medium tracking-tighter leading-[0.9] text-text-primary"
              style={{
                maskImage: "linear-gradient(180deg, black 0%, black 80%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(180deg, black 0%, black 80%, transparent 100%)",
              }}
            >
              La logistique,
              <br />
              <span className="bg-gradient-to-br from-white via-white to-gold-400 bg-clip-text text-transparent">
                avec exigence.
              </span>
            </h1>

            <p className="animate-fade-in delay-300 max-w-xl text-lg text-text-secondary leading-relaxed">
              SPEEDY TL conçoit et opère des chaînes de transport fiables
              pour les entreprises marocaines. Flotte dédiée, suivi
              permanent, livraison engagée.
            </p>

            <div className="animate-fade-in delay-400 flex flex-col sm:flex-row gap-4">
              <button className="group inline-flex items-center justify-center gap-2 rounded-chip bg-gold-500 px-8 py-4 text-sm font-semibold text-navy-950 transition-all hover:scale-[1.02] hover:bg-gold-400 active:scale-[0.98]">
                Demander un devis
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button className="group inline-flex items-center justify-center gap-2 rounded-chip border border-border-strong bg-navy-700/30 px-8 py-4 text-sm font-semibold text-text-primary backdrop-blur-sm transition-colors hover:bg-navy-700/50 hover:border-gold-500">
                <Play className="w-4 h-4 fill-current" />
                Voir la présentation
              </button>
            </div>
          </div>

          {/* --- RIGHT COLUMN --- */}
          <div className="lg:col-span-5 space-y-6 lg:mt-12">
            <div className="glass animate-fade-in delay-500 relative overflow-hidden rounded-3xl p-8 shadow-2xl">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-700/50 ring-1 ring-border-strong">
                    <Target className="h-6 w-6 text-gold-500" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold tracking-tight text-text-primary">
                      150+
                    </div>
                    <div className="text-sm text-text-secondary">Livraisons par mois</div>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Satisfaction client</span>
                    <span className="text-text-primary font-medium">98%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-navy-800/60">
                    <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-gold-300 to-gold-500" />
                  </div>
                </div>

                <div className="h-px w-full bg-border mb-6" />

                <div className="grid grid-cols-3 gap-4 text-center">
                  <StatItem value="12+" label="Années" />
                  <div className="w-px h-full bg-border mx-auto" />
                  <StatItem value="24/7" label="Support" />
                  <div className="w-px h-full bg-border mx-auto" />
                  <StatItem value="100%" label="Qualité" />
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-navy-700/40 px-3 py-1 text-[10px] font-medium tracking-wide text-text-secondary">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-500 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500" />
                    </span>
                    ACTIF
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-navy-700/40 px-3 py-1 text-[10px] font-medium tracking-wide text-text-secondary">
                    <Crown className="w-3 h-3 text-gold-500" />
                    PREMIUM
                  </div>
                </div>
              </div>
            </div>

            <div className="glass animate-fade-in delay-500 relative overflow-hidden rounded-3xl py-8">
              <h3 className="mb-6 px-8 text-sm font-medium text-text-secondary">
                Ils nous font confiance
              </h3>

              <div
                className="relative flex overflow-hidden"
                style={{
                  maskImage:
                    "linear-gradient(to right, transparent, black 20%, black 80%, transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent, black 20%, black 80%, transparent)",
                }}
              >
                <div className="animate-marquee flex gap-12 whitespace-nowrap px-4">
                  {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 opacity-50 transition-all hover:opacity-100 hover:scale-105 cursor-default grayscale hover:grayscale-0"
                    >
                      <client.icon className="h-6 w-6 text-text-primary fill-current" />
                      <span className="text-lg font-bold text-text-primary tracking-tight">
                        {client.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

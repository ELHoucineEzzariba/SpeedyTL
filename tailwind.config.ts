import type { Config } from "tailwindcss";

// SPEEDY TL – Tailwind-Theme v2 ("Royal Navy + Royal Gold"). Redesign v11:
// Hell/Dunkel-Umschalter (Kundenwunsch) – `bg`/`bg-subtle`/`surface`/
// `surface-hover`/`text-*`/`border*` sind jetzt KEINE festen Hex-Werte mehr,
// sondern `rgb(var(--x) / <alpha-value>)`, gespeist aus den Theme-Variablen
// in globals-tokens.css (dort per `[data-theme="light"]` überschrieben) –
// das erhält gleichzeitig Tailwinds Opacity-Modifier-Syntax (z.B.
// `bg-surface/40`). `navy`/`gold` bleiben feste Marken-Skalen (siehe
// Begründung in globals-tokens.css) und ändern sich NICHT mit dem Theme.
const config: Config = {
  darkMode: undefined, // Umschaltung läuft über `data-theme` + CSS-Variablen, nicht über Tailwinds Klassen-Strategie
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050B18",
          900: "#0A1530",
          800: "#0F1E42",
          700: "#16295C",
          600: "#1F3A78",
          500: "#2C4D99",
          DEFAULT: "#0F1E42",
        },
        gold: {
          300: "#F3E3AB",
          400: "#E2C05F",
          500: "#C9A227",
          600: "#A9821B",
          700: "#7A5F17",
          DEFAULT: "#C9A227",
        },
        bg: "rgb(var(--color-bg) / <alpha-value>)",
        "bg-subtle": "rgb(var(--color-bg-subtle) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        "surface-hover": "rgb(var(--color-surface-hover) / <alpha-value>)",
        text: {
          primary: "rgb(var(--color-text-primary) / <alpha-value>)",
          secondary: "rgb(var(--color-text-secondary) / <alpha-value>)",
          muted: "rgb(var(--color-text-muted) / <alpha-value>)",
        },
        border: "var(--color-border)",
        "border-strong": "var(--color-border-strong)",
        "on-light-bg": "#FBFAF6",
        "on-light-text": "#10192F",
      },
      fontFamily: {
        // Body/UI: klar, seriös, B2B-tauglich. Display: nur für große
        // Headlines – injiziert die "luxuriöse" editoriale Note, ohne dass
        // die ganze Seite wie ein Beauty-/Fashion-Brand wirkt (EL-Prinzip:
        // ein dominantes visuelles Statement, kein Stil-Mix).
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      borderRadius: {
        card: "18px",
        chip: "999px",
      },
      boxShadow: {
        card: "var(--shadow-elevate)",
        "gold-glow": "var(--shadow-gold-glow)",
      },
      backgroundImage: {
        "royal-radial":
          "radial-gradient(120% 120% at 15% 0%, rgba(44,77,153,0.35) 0%, rgba(5,11,24,0) 55%)",
        "gold-line": "linear-gradient(90deg, transparent, #C9A227, transparent)",
        "gold-text": "linear-gradient(90deg, #E2C05F, #F3E3AB 45%, #C9A227)",
      },
      // Die Marquee-Keyframes/-Animation liegen jetzt als reines CSS in
      // globals.css (`.animate-speedy-marquee`) statt hier – Änderungen an
      // `theme.extend.animation/keyframes` werden von manchen Next-Dev-
      // Setups erst nach einem Neustart des Dev-Servers übernommen, reines
      // CSS in einer bereits importierten Datei dagegen sofort. Das war die
      // wahrscheinlichste Ursache, warum die Logo-Reihe zunächst stillstand.
    },
  },
  plugins: [],
};

export default config;

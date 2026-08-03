// SPEEDY TL – programmatische Farb-Tokens v2 ("Royal Navy + Royal Gold").
// Identisch zu tailwind.config.ts / globals-tokens.css, hier als TS-Objekt
// für Stellen, die Farben zur Laufzeit brauchen (SVG-Attribute, Canvas/R3F
// Material-Farben – Tailwind-Klassen wirken dort nicht).

export const BRAND = {
  navy950: "#050B18",
  navy900: "#0A1530",
  navy800: "#0F1E42",
  navy700: "#16295C",
  navy600: "#1F3A78",
  navy500: "#2C4D99",
  gold300: "#F3E3AB",
  gold400: "#E2C05F",
  gold500: "#C9A227",
  gold600: "#A9821B",
  gold700: "#7A5F17",
} as const;

export const SURFACE = {
  bg: BRAND.navy950,
  bgSubtle: BRAND.navy900,
  surface: BRAND.navy700,
  surfaceHover: BRAND.navy600,
  border: "rgba(245, 247, 251, 0.1)",
  borderStrong: "rgba(201, 162, 39, 0.35)",
  textPrimary: "#F5F7FB",
  textSecondary: "#AAB4CC",
  textMuted: "#7382A3",
} as const;

// Für R3F-Materialien (Truck-Lackierung, Morocco-Map-Akzent, Lichtfarben) –
// bewusst nur Navy/Gold, kein zusätzliches "Ad-hoc"-Blau (EL-Prinzip:
// Akzentfarben für Aktion/Status, nicht Dekoration überall).
export const SCENE_COLOR = {
  rimLight: BRAND.gold500,
  fillLight: "#8FA3D9",
  mapBase: BRAND.navy700,
  mapAccent: BRAND.gold500,
} as const;

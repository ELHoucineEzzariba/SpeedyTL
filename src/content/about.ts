// SPEEDY TL – nur noch die Icon-Zuordnung für AboutSection.tsx (Titel/Text
// kommen jetzt aus translations.ts' `about.items`, Redesign v12) – Reihenfolge
// MUSS mit der Reihenfolge in `about.items` (fr/en/ar) übereinstimmen:
// [0] Qui sommes-nous / Who we are / من نحن؟
// [1] Notre Histoire / Our Story / قصتنا
// [2] Notre Engagement / Our Commitment / التزامنا

export const ABOUT_ICON_KEYS = ["identity", "history", "commitment"] as const;

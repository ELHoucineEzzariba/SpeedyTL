// SPEEDY TL – nur noch die Icon-Zuordnung für ExpertiseSection.tsx
// (Titel/Text kommen jetzt aus translations.ts' `expertise.items`,
// Redesign v12) – Reihenfolge MUSS mit `expertise.items` (fr/en/ar)
// übereinstimmen: Transport spécialisé, Livraison rapide, Relation
// directe, Réseau stratégique, Fiabilité, Flexibilité.

export const EXPERTISE_ICON_KEYS = [
  "truck",
  "clock",
  "user",
  "network",
  "shield",
  "flexible",
] as const;

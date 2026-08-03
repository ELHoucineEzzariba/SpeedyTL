// SPEEDY TL – nur noch die Icon-/Schritt-Zuordnung für ProcessSteps.tsx
// (Titel/Text kommen jetzt aus translations.ts' `process.steps`, Redesign
// v12) – Reihenfolge MUSS übereinstimmen: Anfrage → Abholung → Transport →
// Zustellung.

export const PROCESS_ICON_KEYS = ["request", "pickup", "transport", "delivery"] as const;

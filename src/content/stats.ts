// SPEEDY TL – Kennzahlen für StatsSection.tsx.
// WICHTIG: `value` sind DEMO-Platzhalterzahlen, keine echten Firmenzahlen –
// nötig, damit die Count-up-Animation (Redesign v2) etwas Sinnvolles zum
// Hochzählen hat. Vorher stand hier "XX+" (nicht animierbar). Bitte vor
// Go-Live durch die echten Werte des Kunden ersetzen – nicht als reale
// Zahlen ausgeben.
//
// Redesign v12: `label` ist jetzt ein Übersetzungs-KEY (aus
// translations.ts' `stats`-Objekt) statt eines fest verdrahteten
// französischen Strings – StatsSection.tsx löst ihn über useLocale() auf.

export type Stat = { key: "years" | "deliveries" | "cities" | "clients"; value: number; suffix: string };

export const STATS: Stat[] = [
  { key: "years", value: 10, suffix: "+" },
  { key: "deliveries", value: 500, suffix: "+" },
  { key: "cities", value: 10, suffix: "+" },
  { key: "clients", value: 300, suffix: "+" },
];

// SPEEDY TL – echte Firmen-Kontaktdaten (vom Kunden geliefert), zentral
// definiert statt in Footer.tsx UND der Kontakt-Sektion dupliziert zu
// werden.
//
// Die eingebettete Standort-Karte (Google-Maps-iframe) wurde auf
// Kundenwunsch wieder entfernt: "das wäre verwirrend lass nur die adresse
// und lösche die map weil das stimmt nicht übereinander" – die Karte
// (Straßenkreuzung als Zentrum, kein exaktes Gebäude) und der Adresstext
// (mit Residenz/Büronummer) passten optisch nicht zusammen.

// Direkt verglichen statt über lib/demo, damit der Build die echten Werte ganz entfernt.
// In der Demo bleiben die Kontaktdaten draußen, leere Werte blendet die Oberfläche aus.
export const COMPANY_ADDRESS =
  process.env.NEXT_PUBLIC_DEMO === "1"
  ? "Kénitra, Maroc"
  : "Angle rues Ghandi, Mbarek Doukali et Challah, Résidence Meryem C - Bureau N°05, Kénitra 14000";
export const COMPANY_PHONE_LANDLINE = process.env.NEXT_PUBLIC_DEMO === "1" ? "" : "+212 537 37 14 61";
export const COMPANY_PHONE_MOBILE = process.env.NEXT_PUBLIC_DEMO === "1" ? "" : "+212 661 51 92 91";
export const COMPANY_EMAIL = process.env.NEXT_PUBLIC_DEMO === "1" ? "" : "contact@speedytl.com";

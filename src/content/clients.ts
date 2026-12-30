// SPEEDY TL – Kundenlogos für die Marquee unter dem 3D-Hero
// (`ClientLogoMarquee.tsx`). Quelle: `kundenlogos/`-Ordner im Projekt.
//
// WICHTIG: das sind reale Markenlogos (u.a. DHL, Stellantis Maroc, Magna
// Seating). Das ist NICHT dasselbe wie die Slack-Logo-Warnung beim
// NovaFlow-Projekt (dort ging es um FIKTIVE Demo-Daten, die eine nicht
// existierende Integration suggeriert hätten) – hier handelt es sich um
// eure tatsächlichen Kunden, deren Logos ihr selbst bereitgestellt habt.
// Trotzdem als Hinweis: bei international bekannten Marken (v.a. DHL,
// Stellantis) lohnt sich ein kurzer Check, ob ihr für die Nutzung des
// Logos auf eurer Website (nicht nur die Erwähnung als Kunde) eine
// aktuelle Freigabe/Vereinbarung mit dem jeweiligen Kunden habt – üblich
// bei Referenzlisten, aber es gibt vereinzelt Unternehmen mit strengen
// Markenrichtlinien dazu.

export type Client = {
  id: string;
  name: string;
  logo: string;
};

export const CLIENTS: Client[] = process.env.NEXT_PUBLIC_DEMO === "1" ? [] : [
  { id: "dhl", name: "DHL", logo: "/images/clients/dhl.png" },
  { id: "stellantis", name: "Stellantis Maroc", logo: "/images/clients/stellantis.png" },
  { id: "magna-seating", name: "Magna Seating", logo: "/images/clients/magna-seating.png" },
  { id: "nexteer", name: "Nexteer Automotive", logo: "/images/clients/nexteer.png" },
  { id: "mta", name: "MTA", logo: "/images/clients/mta.png" },
  { id: "coficab", name: "Coficab Kénitra", logo: "/images/clients/coficab.png" },
  { id: "xpo-logistics", name: "XPO Logistics", logo: "/images/clients/xpo-logistics.png" },
  { id: "plasticum", name: "Plasticum", logo: "/images/clients/plasticum.png" },
  { id: "im-gears", name: "IM Gears", logo: "/images/clients/im-gears.png" },
  {
    id: "plastics-and-plating",
    name: "Plastics and Plating",
    logo: "/images/clients/plastics-and-plating.png",
  },
];

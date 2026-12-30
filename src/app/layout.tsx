import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme/ThemeProvider";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { DEMO } from "@/lib/demo";
import { LegalFooter } from "./_legal/LegalPage";

// SPEEDY TL – Redesign v2 ("Royal Navy + Royal Gold", seriös/luxuriös/premium).
// Zwei-Font-System statt reinem UI-Sans: Inter fürs Fließtext/UI (seriös,
// B2B-lesbar), Fraunces NUR für große Display-Headlines (Hero-H1, große
// Sektionstitel) – injiziert die geforderte editoriale Luxus-Note, ohne dass
// Formulare/Navigation/Body-Text wie eine Fashion-Marke wirken.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700", "900"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SPEEDY TL – Transport & Logistique",
  description:
    "SPEEDY TL – Expert logistique au Royaume du Maroc. La logistique, avec exigence.",
  icons: {
    icon: [
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  // Die Vorschau soll in Suchmaschinen nicht neben der echten Firmenseite stehen.
  ...(DEMO && { robots: { index: false, follow: false } }),
  openGraph: { images: ["/images/og/og-image.png"] },
  twitter: { card: "summary_large_image", images: ["/images/og/og-image.png"] },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* No-flash Theme-Script: liest die gespeicherte Wahl SYNCHRON,
            noch vor dem ersten Paint, und setzt `data-theme` direkt auf
            <html> – ohne das würde die Seite kurz im Standard-Theme
            aufblitzen, bevor React im Client hydriert und umschaltet. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("speedy-theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`,
          }}
        />
        {/* Gleiches Prinzip für die Sprache: `dir`/`lang` schon vor dem
            ersten Paint setzen, damit ein RTL-Layout (Arabisch) nicht erst
            sichtbar "umklappt", nachdem React hydriert hat. Der Text-Inhalt
            selbst kann trotzdem kurz Französisch aufblitzen (siehe
            LocaleProvider.tsx) – bei einer reinen Client-Seite ohne
            Locale-Routing ein bewusst akzeptierter Kompromiss. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var l=localStorage.getItem("speedy-locale");if(l==="fr"||l==="en"||l==="ar"){document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-bg font-sans text-text-primary antialiased">
        <ThemeProvider>
          <LocaleProvider>{children}</LocaleProvider>
        </ThemeProvider>
        <LegalFooter />
      </body>
    </html>
  );
}

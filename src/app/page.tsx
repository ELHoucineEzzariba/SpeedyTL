// SPEEDY TL – Startseite, Redesign v2 ("Royal Navy + Royal Gold", seriös/
// luxuriös/premium, 3D-animiert). Setzt alle Sektionen zusammen: Hero
// (echtes 3D-LKW-Modell + HeroContent + Kundenlogo-Marquee direkt darunter),
// Kennzahlen, Notre expertise (Redesign v8: verschmolzene Services+Netzwerk-
// Sektion, siehe ExpertiseSection.tsx), Ablauf, Referenzen, Kontaktformular.

import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero3DScene } from "@/components/hero/Hero3DScene";
import { HeroContent } from "@/components/hero/HeroContent";
import { ClientLogoMarquee } from "@/components/hero/ClientLogoMarquee";
import { TrustedByLabel } from "@/components/hero/TrustedByLabel";
import { StatsSection } from "@/components/stats/StatsSection";
import { ProcessSteps } from "@/components/process/ProcessSteps";
import { AboutSection } from "@/components/about/AboutSection";
import { ExpertiseSection } from "@/components/expertise/ExpertiseSection";
import { QuoteForm } from "@/components/contact/QuoteForm";
import { DemoHinweis } from "@/components/layout/DemoHinweis";
import { DEMO } from "@/lib/demo";
import { ContactInfo } from "@/components/contact/ContactInfo";

export default function Home() {
  return (
    <div id="top">
      {DEMO && <DemoHinweis />}
      <Header />

      <main>
        {/* Hero */}
        {/* `dir="ltr"` bewusst FEST auf die Hero-Sektion, unabhängig von der
            Seitensprache: die LKW-Position ist über physische `left`/`top`-
            Prozentwerte auf das Hintergrundbild-Podest kalibriert (siehe
            Kommentare unten) – diese "flippen" bei `dir="rtl"` NICHT mit
            (nur logische Properties/Flexbox täten das), während die
            Textkarte daneben (normaler Block-Fluss, kein Flex/Grid) bei
            RTL sehr wohl automatisch auf die rechte Seite rutscht – das
            Ergebnis wäre eine Überlappung von Text und LKW in Arabisch.
            HeroContent.tsx erzwingt innen wieder `dir` aus useLocale(),
            damit arabischer Text trotzdem korrekt rechtsbündig/RTL
            dargestellt wird – nur die ÄUSSERE Positionierung bleibt fix. */}
        <section dir="ltr" className="relative overflow-hidden bg-bg">
          {/* Redesign v7: eigener "Foto-Bereich"-Wrapper mit FESTER Höhe
              (nur ab `lg`), statt die Höhe der ganzen Sektion implizit über
              den Inhalt (Textkarte + LKW-Canvas + Marquee zusammen) wachsen
              zu lassen. Grund: eine frühere Version koppelte Textkarte und
              Canvas über ein gemeinsames Grid mit `items-stretch` – jede
              Vergrößerung/Verschiebung des Canvas zog dadurch automatisch
              die ganze Sektion mit in die Höhe, was zu einem riesigen,
              größtenteils leeren Hero führte (Kundenfeedback: "alles
              sooooo groooooss und lkw so klein"). Die feste Höhe hier hält
              das kompakt UND gibt den Prozent-Positionen unten (für den auf
              dem Hintergrundbild-Podest platzierten LKW) eine stabile,
              bekannte Bezugsgröße – unabhängig von der (variablen) Höhe des
              Marquees darunter. */}
          <div className="relative lg:h-[680px]">
            {/* Vom Kunden geliefertes Hintergrundbild (Podest-Glow +
                Weltkarte) ersetzt die frühere handgezeichnete
                SVG-Annäherung (HeroNetworkBackdrop). `bg-royal-radial`
                bleibt als dezentes zusätzliches Tint erhalten, damit der
                linke Textbereich etwas dunkler/kontrastreicher bleibt als
                die reine Fotovorlage. */}
            <Image
              src="/images/bg.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-royal-radial" aria-hidden />
            <div className="absolute inset-0 bg-navy-950/25" aria-hidden />

            {/* `lg:w-fit`: ohne das spannt dieser Wrapper (als Block-Element)
                die volle Breite des Foto-Bereichs auf – unsichtbar zwar,
                aber bei `z-10` (höher als die LKW-Ebene bei `z-6`) hätte er
                trotzdem JEDEN Klick/Hover über dem Canvas abgefangen, noch
                bevor er den LKW erreicht (genau das hat den Hover-Dreheffekt
                stillschweigend blockiert). */}
            <div className="relative z-10 flex min-h-[420px] items-center px-6 py-16 sm:px-10 lg:h-full lg:w-fit lg:min-h-0 lg:px-12 lg:py-0 xl:px-16">
              <div className="lg:max-w-[420px]">
                <HeroContent />
              </div>
            </div>

            {/* LKW-Ebene: absolut relativ zu DIESEM Foto-Wrapper (nicht zur
                ganzen Sektion) positioniert – Prozent-Werte sind auf das
                runde Podest im Hintergrundbild kalibriert, Kundenwunsch:
                der LKW soll sichtbar AUF diesem Podest stehen. Nur ab `lg`
                absolut; darunter bleibt der LKW im normalen Fluss direkt
                unter der Textkarte, weil `object-cover` das Foto dort
                anders zuschneidet und eine feste Prozent-Position nicht
                zuverlässig träfe. */}
            <div className="relative z-10 px-6 pb-10 sm:px-10 lg:absolute lg:inset-auto lg:left-[41%] lg:top-[50%] lg:z-[6] lg:w-[50%] lg:px-0 lg:pb-0">
              <Hero3DScene />
            </div>
          </div>

          {/* Kundenlogo-Marquee direkt unter dem 3D-LKW, wie gewünscht. */}
          <div className="relative z-10 border-t border-border py-8 sm:py-10">
            <TrustedByLabel />
            <ClientLogoMarquee />
          </div>
        </section>

        {/* Die Kennzahlen sind Platzhalter, deshalb zeigt die Demo sie nicht. */}
        {!DEMO && <StatsSection />}

        <AboutSection />

        <ExpertiseSection />

        <ProcessSteps />

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 bg-bg-subtle py-20 sm:py-28">
          <div className="mx-auto grid max-w-5xl gap-10 px-6 lg:grid-cols-2 lg:gap-14">
            <ContactInfo />
            <QuoteForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

# SPEEDY TL – Detaillierter Plan & Roadmap für Claude Code

Website-Relaunch für SPEEDY TL (Transport & Logistik, Marokko). Ersetzt die Design-Richtung aus dem vorherigen Claude-Design-Prompt vollständig: **helles** Theme statt dunkel, **Dunkelblau + Gold** statt neutraler Farben, und ein **echtes, funktionierendes** 3D-Element statt der nicht funktionierenden Mockup-Version. Dieser Plan ist bewusst so sortiert, dass die 3D-Technik zuerst isoliert abgesichert wird, bevor der Rest der Seite entsteht.

## 1. Überblick & Ziel

Eine helle, hochwertige B2B-Website für ein marokkanisches Transport-/Logistikunternehmen, mit einem echten, performanten 3D-Fahrzeug-/Frachtelement als visuellem Kernstück (kein Mockup, kein Fake-3D-Look per CSS – tatsächliches WebGL über React Three Fiber).

## 2. Design-System

**Farb-Tokens:**
```css
--color-bg:            #FFFFFF;
--color-bg-subtle:     #F5F7FA;   /* Sektionshintergründe zur Abwechslung */
--color-navy:          #0B2545;   /* Primärfarbe: Header, Buttons, Headlines */
--color-navy-hover:    #163A6B;
--color-gold:          #C9A24A;   /* Akzent: CTAs, Icons, Hervorhebungen */
--color-gold-hover:    #B8912F;
--color-text-primary:  #10233F;
--color-text-secondary:#4B5A70;
--color-border:        #E2E6ED;
```
Ein Akzentton (Gold) für Aktionen/Hervorhebungen, Navy als Markenfarbe für Struktur/Typografie – keine weiteren Farben ohne Bedeutung hinzufügen.

**Typografie:** eine klare Sans-Serif, großzügige Headlines in Navy, Fließtext in Text-Secondary. Kein Dark Mode für v1 – bewusst durchgehend hell.

**3D-Look-Anpassung ans helle Theme:** kein dunkles, cinematic-moodiges Lighting mehr (das passte zur alten dunklen Richtung), sondern ein helles "Studio-Produktfoto"-Lighting: heller/neutraler Hintergrund oder sanfter Verlauf, weiches Dreipunkt-Licht, dezenter Schatten unter dem Fahrzeug, optional ein schmaler Gold-Streiflicht-Akzent, der die Markenfarbe ins 3D-Objekt trägt, ohne es dunkel wirken zu lassen.

## 3. Tech-Stack

- Next.js (App Router), TypeScript, Tailwind CSS
- **React Three Fiber (`@react-three/fiber`) + `@react-three/drei`** für die 3D-Szene – etablierte, gut dokumentierte Kombination, kein Grund, WebGL roh anzusteuern
- Framer Motion für 2D-UI-Übergänge (Sektionen, Karten, Formular-Zustände)
- Firebase Firestore für eingehende Kontaktanfragen/Devis-Anfragen
- E-Mail-Benachrichtigung bei neuer Anfrage über einen Transactional-Email-Dienst (z. B. Resend) – der Kunde muss neue Leads tatsächlich mitbekommen, nicht nur in einer Datenbank liegen haben

## 4. 3D-Konzept & technische Anforderungen (kritischer Abschnitt)

**Voraussetzung, bevor Phase 1 beginnt:** ein echtes 3D-Modell (GLB/GLTF-Format) eines LKW/Transporters oder einer Frachtbox/Containers muss vorliegen – entweder lizenziert von einer Plattform wie Sketchfab/CGTrader/TurboSquid (auf kommerzielle Nutzungsrechte achten) oder custom modelliert. **Claude Code kann kein 3D-Modell erschaffen** – dieser Punkt ist ein externes Beschaffungsproblem, kein Coding-Problem. Für die ersten Test-Phasen reicht ein einfaches CC0-Platzhaltermodell (z. B. von Poly Haven), das später gegen ein markenpassendes Modell getauscht wird.

**Warum die Claude-Design-3D-Version vermutlich nicht lief (zur Einordnung, nicht Teil des Codes):** Mockup-Vorschau-Tools rendern selten echtes WebGL zuverlässig, oft fehlen Canvas-Größenzuweisung, Asset-Ladepfade oder Ladezustände. Deshalb hier explizit:

- Der `<Canvas>`-Container braucht eine **explizite Höhe/Breite** vom übergeordneten Element – die häufigste Ursache für "3D zeigt nichts an" ist ein Elternelement mit Höhe 0.
- Modell-Laden über `useGLTF` aus `drei`, **immer** in `<Suspense>` mit sichtbarem Ladezustand (nicht stiller weißer Bildschirm während des Ladens).
- WebGL-Kontextverlust abfangen (z. B. bei Tab-Wechsel auf schwachen Geräten) statt dauerhaft schwarzem Canvas.
- `dpr`-Obergrenze setzen (z. B. `[1, 2]`), Textur-/Polycount des Modells niedrig genug für Mobile halten.
- Fallback: kein WebGL verfügbar oder `prefers-reduced-motion` aktiv → hochwertiges statisches Bild des Fahrzeugs zeigen statt der 3D-Szene.

## 5. Content-Struktur

Kein CMS für v1 (bewusster Scope-Cut, spätere Phase möglich) – Inhalte als strukturierte TypeScript-Daten:

```ts
// content/services.ts
type Service = { id: string; title: string; description: string; icon: string };

// content/stats.ts
type Stat = { label: string; value: string };  // z.B. "Années d'expérience", "15+"
```

**Kontaktanfragen (Firestore):**
```
quoteRequests/{id}
  - companyName: string
  - contactName: string
  - email: string
  - phone: string
  - transportNeed: string
  - message: string
  - createdAt: timestamp
  - status: "new" | "contacted"
```

## 6. Seitenstruktur & Komponenten

- **`components/hero/Hero3DScene.tsx`** – der React-Three-Fiber-Canvas, isoliert testbar (siehe Roadmap Phase 1)
- **`components/hero/HeroContent.tsx`** – Firmenname, Claim, zwei CTAs ("Demander un devis", "Découvrir nos services"), liegt über der 3D-Szene
- **`components/services/ServiceCard.tsx`** – Icon, Titel, Beschreibung, Hover-Zustand
- **`components/network/CoverageMap.tsx`** – Marokko-Karte mit Standorten/Routen, animierte Linien
- **`components/stats/StatsSection.tsx`** – große Zahlen, beim Scrollen einblendend
- **`components/process/ProcessSteps.tsx`** – Anfrage → Abholung → Transport → Zustellung
- **`components/testimonials/TestimonialCard.tsx`**
- **`components/contact/QuoteForm.tsx`** – Formularfelder gemäß Datenmodell, Zustände leer/Fokus/Fehler/Erfolg

## 7. Ordnerstruktur

```
src/
├── app/
│   ├── page.tsx
│   └── api/
│       └── quote-request/route.ts      # Firestore-Speicherung + E-Mail-Trigger
├── components/
│   ├── hero/{Hero3DScene.tsx, HeroContent.tsx}
│   ├── services/ServiceCard.tsx
│   ├── network/CoverageMap.tsx
│   ├── stats/StatsSection.tsx
│   ├── process/ProcessSteps.tsx
│   ├── testimonials/TestimonialCard.tsx
│   └── contact/QuoteForm.tsx
├── content/{services.ts, stats.ts, process.ts}
├── lib/{firebase/client.ts, email/sendNotification.ts}
├── public/models/                       # GLB-Dateien
└── types/quoteRequest.ts
```

## 8. Setup & Environment

- Pakete: `next react react-dom typescript tailwindcss @react-three/fiber @react-three/drei three framer-motion firebase resend`
- `.env.local`: `NEXT_PUBLIC_FIREBASE_*`-Config, `RESEND_API_KEY` (serverseitig), Ziel-E-Mail-Adresse für Lead-Benachrichtigungen

## 9. Roadmap (mit Definition of Done je Phase)

**Phase 0 – Vorbereitung**
3D-Asset besorgen (GLB, lizenziert oder Platzhalter), Next.js/TS/Tailwind-Grundgerüst, Design-Tokens aus Abschnitt 2 anlegen.
*Fertig wenn:* Asset-Datei liegt lokal vor, leeres Next.js-Projekt läuft mit den Farb-Tokens im Tailwind-Theme.

**Phase 1 – 3D-Grundgerüst isoliert testen (kritischste Phase)**
`@react-three/fiber`/`drei` installieren, auf einer eigenen Test-Route einen simplen Platzhalter (Box/Sphere aus drei, **nicht** das finale Modell) im Canvas rendern und rotieren lassen.
*Fertig wenn:* das Platzhalter-Objekt dreht sich sichtbar und flüssig in Chrome, Firefox und Safari, Desktop und Mobile. **Erst wenn das zuverlässig läuft, mit Phase 2 weitermachen** – das ist genau der Punkt, an dem es vorher gescheitert ist.

**Phase 2 – Echtes Modell einbinden**
GLB laden via `useGLTF`, `<Suspense>` mit sichtbarem Ladezustand, Lighting-Setup gemäß Abschnitt 4.
*Fertig wenn:* das echte Fahrzeug-/Frachtmodell korrekt texturiert und beleuchtet erscheint, sichtbare Ladeanimation während des Ladens, kein Flackern oder Fehlerzustand.

**Phase 3 – Interaktions-Choreographie**
Rotation an Scroll-Position koppeln, dezentes Maus-Parallax.
*Fertig wenn:* das 3D-Objekt reagiert nachvollziehbar und ruhig auf Scrollen (kein Jitter/Overshoot).

**Phase 4 – Statisches Layout & Content**
Alle Sektionen (Hero, Services, Netzwerk, Kennzahlen, Ablauf, Referenzen, Kontakt) mit Inhalten aus Abschnitt 5, Design-System aus Abschnitt 2 konsequent angewendet.
*Fertig wenn:* komplette Seite von oben bis unten befüllt, helles Navy/Gold-Theme konsistent, keine Ad-hoc-Farben.

**Phase 5 – Kontaktformular**
`/api/quote-request` mit Firestore-Speicherung + E-Mail-Benachrichtigung via Resend.
*Fertig wenn:* eine Test-Anfrage landet nachweisbar in Firestore **und** löst eine tatsächliche E-Mail aus.

**Phase 6 – Responsive & Fallback**
Mobile-Anpassung der 3D-Szene (vereinfachtes Modell oder hochwertiges Standbild), `prefers-reduced-motion`-Variante, Fallback bei fehlendem WebGL.
*Fertig wenn:* auf einem Gerät mit schwacher/ohne GPU zeigt die Seite eine sinnvolle Alternative statt leerer Fläche oder Absturz.

**Phase 7 – Performance & SEO**
Meta-Tags, OG-Image, Lighthouse-Check, 3D-Asset-Größe optimieren (Kompression, Polycount-Reduktion falls nötig).
*Fertig wenn:* Lighthouse-Performance auf Mobile nicht im roten Bereich, alle Meta-/OG-Tags vollständig gesetzt.

## 10. Nicht-funktionale Anforderungen

- 3D-Szene darf die Interaktivität des restlichen Layouts nicht blockieren (Canvas asynchron/lazy laden, Seite bleibt bedienbar während des 3D-Ladens).
- Firestore-Schreibzugriff für das Kontaktformular über Firestore-Regeln auf reines Anlegen (`create`) ohne Leserecht für Besucher beschränken – niemand außer dem Betreiber soll fremde Anfragen einsehen können.
- Resend-/E-Mail-API-Key ausschließlich serverseitig.
- Bewusst kein CMS in dieser Version – Inhaltsänderungen bedeuten Code-Änderung, das ist für den aktuellen Scope in Ordnung, aber dem Kunden gegenüber transparent kommunizieren.

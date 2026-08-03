# SPEEDY TL – Redesign v3 ("Royal Navy + Royal Gold", Glassmorphism)

Kompletter Neuentwurf auf euren Wunsch: das v1-Ergebnis (helles Theme, viel
Fließtext, kaum Bewegung) hat sich "trocken" angefühlt. Dieses Redesign geht
in eine andere Richtung – dunkel, seriös, luxuriös, mit einem echten
animierten 3D-LKW im Hero und den Kundenlogos direkt darunter als
bewegliche Marquee. Alle drei neuen Dateien aus eurem `speedy`-Ordner sind
eingearbeitet: `Long-Haul+Truck.zip` (LKW-Modell), `moroco+map.fbx`
(Marokko-Karte) und `kundenlogos/` (10 Kundenlogos).

**v3-Update (dieser Durchgang) – drei konkrete Punkte aus eurem Feedback:**

1. **"SPEEDY TL soll auf den Anhänger geschrieben werden, nicht über dem
   LKW schweben"** – der Schriftzug ist jetzt kein schwebendes
   `Billboard`-Label mehr, sondern sitzt direkt auf beiden Seitenflächen des
   Anhängers und dreht sich physisch mit dem Fahrzeug mit, wie eine echte
   LKW-Beschriftung. Details in `src/components/hero/TruckModel.tsx`.
2. **"Das Canvas ist zu klein, der LKW dreht nicht perfekt"** – der
   Hero-Canvas-Container ist deutlich größer (war `420–640px` Höhe, jetzt
   `480–720px`), und die Kamera steht weiter weg bei kleinerem Sichtfeld
   (`fov 42 → 32`, Distanz ~5.5 → ~7.8 Einheiten). Grund: bei einer
   Perspective-Kamera ist das horizontale Sichtfeld auf schmalen/hohen
   Containern (z.B. Mobile) enger als das vertikale `fov` – dadurch schnitt
   der lange, flache LKW bei bestimmten Drehwinkeln sichtbar an. Details in
   `src/components/hero/Hero3DScene.tsx`.
3. **"Glassmorphism als Theme für die komplette Website"** – ein neues,
   gemeinsames Klassen-Set (`.glass`, `.glass-strong`, `.glass-light` in
   `src/app/globals.css`) plus ein fester, weicher Gold-/Blau-Aurora-
   Hintergrund ersetzt jetzt sitweit die vorherigen ad-hoc
   `bg-navy-900/60 + backdrop-blur-sm`-Kombinationen einzelner Komponenten:
   Header (beim Scrollen), Hero-Textblock, Footer, Service-/Testimonial-
   Karten, Kontaktformular, Kennzahlen-Panel, Prozess-Icons, Netzwerkkarte
   und die Kundenlogo-Chips.

## Was sich grundlegend geändert hat

- **Farben:** von Hell (Weiß + Navy-auf-Weiß) zu einem durchgehend
  **dunklen** Royal-Navy-Grundton mit Royal-Gold als Akzent – Navy ist jetzt
  die dominante Hintergrundfarbe der ganzen Seite, nicht nur eine Akzentfarbe
  auf Weiß. Werte in `src/app/globals-tokens.css` / `tailwind.config.ts` /
  `src/lib/ui/colorTokens.ts` (immer synchron halten, falls ihr Farben
  anpasst).
- **Typografie:** zwei Schriften statt einer – Inter fürs Fließtext/UI
  (seriös, gut lesbar), **Fraunces** (Serif) NUR für große Headlines (Hero,
  Sektionstitel) für die geforderte luxuriöse/editoriale Note, ohne dass
  Formulare/Navigation wie eine Fashion-Marke wirken. Eingebunden via
  `next/font/google` in `src/app/layout.tsx`.
- **3D:** Phase 1 (rotierende Box-Platzhalter) ist jetzt Phase 2 – ein
  echtes LKW-Modell, dazu ein rotierender 3D-Akzent der Marokko-Karte im
  Netzwerk-Abschnitt. Details unten.
- **Bewegung:** Framer-Motion-Einblendungen auf jeder Sektion, eine
  Endlos-Logo-Marquee, hochzählende Kennzahlen, Pointer-Parallax am LKW,
  Header wird beim Scrollen zur Glass-Leiste. Vorher fast keine Animation
  außer den Stats.
- **Logo-Farbvariante:** das freigestellte Logo gibt es jetzt zusätzlich in
  Gold (`public/images/brand/logo-mark-gold.png`) – die alte Navy-Variante
  wäre auf dem jetzt dunklen Hintergrund fast unsichtbar gewesen. Header,
  Footer und der 3D-Fallback nutzen die neue Gold-Variante.

## 1 – Der 3D-LKW

**Status: erledigt.** Euer bereits konvertiertes `fh16-compressed.glb`
liegt jetzt unter `public/models/truck.glb` – der echte LKW erscheint im
Hero, kein Fallback mehr nötig. Das ursprüngliche `fh16.fbx` aus
`Long-Haul+Truck.zip` war mit **85 MB** (vollständig detaillierter
Innenraum – Armaturenbrett, Sitze, Lenkrad, Monitor) für den Browser zu
schwer; ich konnte es in dieser Sandbox selbst nicht konvertieren (kein
Blender, kein Netzwerkzugriff), daher der folgende Trennschnitt, den ihr
bereits erledigt habt:

- **Ich habe geliefert:** den kompletten Code, der ein optimiertes
  `public/models/truck.glb` erwartet und robust damit umgeht – inkl.
  automatischer Zentrierung/Skalierung (`useAutoFit`, unabhängig vom
  Ausgangs-Maßstab des Modells), Suspense mit sichtbarem Ladezustand, und
  einer Error Boundary, die bei fehlender/fehlerhafter Datei sauber auf einen
  Premium-Fallback statt eines Absturzes umschaltet. **Solange
  `truck.glb` noch nicht existiert, zeigt die Seite einfach den Fallback –
  nichts bricht.**
- **Ihr müsst einmalig:** die Datei aus dem FBX erzeugen. Zwei Wege:

**Weg A – ein Terminal-Befehl (empfohlen, falls Blender installierbar ist):**

```bash
# Blender installieren, falls nicht vorhanden (macOS):
brew install --cask blender

# Das mitgelieferte Skript render/blender_export_truck.py ausführen:
blender --background --python render/blender_export_truck.py -- \
  "Long-Haul Truck/fh16.fbx" \
  "public/models/truck.glb"
```

Das Skript importiert die FBX, exportiert als GLB mit Draco-Kompression
(reduziert die Geometrie typischerweise um das 5–20-fache) und behält alle
Materialien. Reicht meistens aus, um deutlich unter 10 MB zu kommen, ohne
manuell etwas löschen zu müssen.

**Weg B – falls die Datei danach immer noch groß ist:** `fh16.fbx` in
Blender öffnen (GUI), im Outliner die Innenraum-Objekte (Sitze,
Armaturenbrett, Lenkrad, Monitor – erkennbar an Materialnamen wie
`leather`, `fabric_interior`, `TAG interior`, `monitor int`) auswählen und
löschen (für den Hero ist nur die Außenansicht sichtbar), dann File → Export
→ glTF 2.0 (.glb), Compression/Draco aktivieren, unter `public/models/
truck.glb` speichern.

Die Position/Skalierung im Hero passt sich automatisch an, unabhängig
davon, welchen der beiden Wege ihr wählt.

## 2 – Marokko-Karte (3D-Akzent im Netzwerk-Abschnitt)

**Status: erledigt.** `moroco+map.fbx` (188 KB, klein genug für den
direkten Einsatz) liegt bereits unter `public/models/morocco-map.fbx`. Der
Code
(`src/components/network/MoroccoMap3D.tsx`) rotiert sie sanft als
"Blueprint"-Deko-Element (Navy-Solid-Material, unabhängig vom
Ausgangsmaterial neu gesetzt) in der Ecke der bestehenden 2D-Netzwerkkarte.

**Warum die 2D-Karte bleibt:** die 2D-Karte hat echte, benannte
Stadt-Koordinaten (`content/coverage.ts`) mit den animierten
Verbindungslinien – ob und wie diese Städte im Koordinatensystem des
3D-Modells liegen, konnte ich ohne Blender/FBX-Viewer nicht prüfen. Das
3D-Modell ist deshalb bewusst ein zusätzliches Deko-Element statt eines
Ersatzes, und seine Fehlerbehandlung ist so gebaut, dass es bei einem
Ladefehler einfach unsichtbar bleibt (kein Bruch der Seite).

## 3 – Kundenlogo-Marquee unter dem 3D-LKW

`src/components/hero/ClientLogoMarquee.tsx`, direkt unter dem Hero
platziert, wie gewünscht. Alle 10 Logos aus `kundenlogos/` sind eingebunden
(`src/content/clients.ts`, Dateien in `public/images/clients/`):

DHL, Stellantis Maroc, Magna Seating, Nexteer Automotive, MTA, Coficab
Kénitra, XPO Logistics, Plasticum, IM Gears, Plastics and Plating.

Endlos-Scroll per CSS (kein JS-Ticker), pausiert bei Hover, steht still bei
`prefers-reduced-motion`. Jedes Logo sitzt in einer neutralen Chip-Karte
(vereinheitlicht die sehr unterschiedlichen Original-Hintergründe – z.B.
DHLs Gold-Verlauf vs. Stellantis' Navy-Block), Graustufen→Farbe beim Hover.

**Kurzer Hinweis, kein Blocker:** das sind reale Marken-Logos, nicht
fiktive Demo-Daten (anders als die Slack-Logo-Warnung beim
NovaFlow-Projekt). Bei so bekannten Marken wie DHL oder Stellantis lohnt
sich trotzdem ein kurzer Check, ob eure Vereinbarung mit dem jeweiligen
Kunden die Logo-Nutzung auf der öffentlichen Website ausdrücklich abdeckt –
üblich bei Referenzlisten, aber manche Unternehmen haben spezifische
Markenrichtlinien dazu.

## 4 – Der Firmenschriftzug auf dem Anhänger

`src/components/hero/TruckModel.tsx`: "SPEEDY TL" sitzt jetzt auf den
Seitenflächen des Anhängers statt darüber zu schweben. Da die genauen
UV-Koordinaten/Flächen eures konkreten Modells mir nicht bekannt sind, wird
die Platzierung aus der Bounding Box abgeleitet: die längere der beiden
horizontalen Achsen (X/Z) gilt als Längsachse des LKWs, die kürzere als
Querachse – an deren beiden Enden liegt die große, flache Seitenfläche, auf
der bei echten LKWs die Beschriftung sitzt. Der Text erscheint auf BEIDEN
Seiten (wie bei echter LKW-Beschriftung üblich) und ist direkt in der
rotierenden Gruppe geparkt, dreht sich also physisch mit.

**Falls die Seite beim Testen falsch aussieht** (Text steht z.B. an der
Front/Heck statt an der Längsseite): in `TruckModel.tsx` die Konstante
`FORCE_LENGTH_AXIS` von `null` auf `"x"` oder `"z"` setzen, um die
erkannte Achse manuell zu erzwingen – ein Ein-Zeilen-Fix, kein Rebuild
nötig.

## 5 – Glassmorphism-Theme (sitweit)

Auf Wunsch "Glassmorphism als Theme für die komplette Website" gibt es jetzt
drei gemeinsame Klassen in `src/app/globals.css`:

- **`.glass`** – Standard für Karten/Panels auf dunklem Grund (Service-,
  Testimonial-Karten, Kontaktformular, Kennzahlen-Panel, Prozess-Icons,
  Netzwerkkarte, Hero-Textblock).
- **`.glass-strong`** – kräftigere Variante für Flächen, die zuverlässig
  Kontrast brauchen (Header im gescrollten Zustand, Footer, Erfolgs-Zustand
  des Kontaktformulars).
- **`.glass-light`** – helle Variante für die Kundenlogo-Chips, die auf
  ihrem ursprünglich hellen Hintergrund lesbar bleiben müssen.

Dahinter liegt ein fester (`position: fixed`), weicher Gold-/Blau-Aurora-
Hintergrund (`body::before`), der dem `backdrop-filter: blur()` der
Glas-Flächen etwas Farbiges zum Durchscheinen gibt – ohne ihn würde der
Blur-Effekt auf einer einfarbigen Fläche kaum sichtbar sein.

## 6 – Was sonst noch neu ist

- **`CountUp`** (`src/components/stats/CountUp.tsx`): Kennzahlen zählen
  beim Scrollen hoch. Dafür musste `content/stats.ts` von Text-Platzhaltern
  ("XX+") auf **Demo-Zahlen** (12, 500, 25, 300) umgestellt werden – reine
  Beispielwerte für die Animation, keine echten Firmenzahlen. Bitte vor
  Go-Live durch eure echten Zahlen ersetzen.
- **Header**: startet transparent über dem Hero, wird beim Scrollen zur
  `.glass-strong`-Leiste.
- **ProcessSteps**: durchgehende Gold-Timeline-Linie auf Desktop statt vier
  isolierter Karten.
- **Farb-Kontrast**: Fokus-Ring und Textauswahl sind jetzt Gold statt
  Browser-Blau, dunkle Scrollbar statt hellem Standard (`globals.css`).

## Verifikation

Der komplette `src/`-Code wurde erneut gegen strukturelle TypeScript-Stubs
geprüft (`tsc --noEmit --strict`) – **0 Fehler**, inklusive der neuen
React-Three-Fiber-/drei-/framer-motion-/next-Importe (`useGLTF`, `useFBX`,
`Environment`, `ContactShadows`, `motion.*`, `next/font/google`,
`next/image`). Ein echtes `npm install` konnte weiterhin nicht ausgeführt
werden (Netzwerk gesperrt) – ihr habt die Pakete aber bereits lokal
installiert, das Projekt läuft.

## Noch offen

- Beim ersten echten Testen auf eurem Rechner kurz prüfen, ob der
  "SPEEDY TL"-Schriftzug tatsächlich an der Längsseite des Anhängers sitzt
  (siehe `FORCE_LENGTH_AXIS`-Hinweis in Abschnitt 4) – ohne visuellen
  Zugriff auf euer konkretes Modell in dieser Sandbox war das nicht
  hundertprozentig verifizierbar.
- Echte Kennzahlen in `content/stats.ts` statt der Demo-Zahlen.
- `content/services.ts` / `content/testimonials.ts` weiterhin
  Platzhaltertexte (aus v1 übernommen) – bitte gegenlesen/freigeben.
- Firestore-Anbindung, `/api/quote-request`-Route, Resend-E-Mail-Versand:
  unverändert aus v1, nicht Teil dieses Redesigns.

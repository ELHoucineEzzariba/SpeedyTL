# SpeedyTL

Entwurf für die Website einer Spedition in Marokko. Im Einstieg dreht sich ein Lkw in 3D, darunter laufen die Städte durch, die er anfährt. Die Seite gibt es auf Französisch, Englisch und Arabisch, auf Arabisch von rechts nach links.

**Live:** [speedytl.pages.dev](https://speedytl.pages.dev)

Kontaktdaten und Kundenlogos sind nicht enthalten. Das Anfrageformular prüft die Eingaben, verschickt aber nichts.

## Mein Teil

Ich habe die Richtung vorgegeben und Entwürfe überarbeiten lassen, zum Beispiel bis der Schriftzug auf dem Anhänger saß und der Lkw beim Drehen nicht mehr abgeschnitten war. Der Code entstand mit Claude.

## Starten

```bash
npm install
npm run dev          # http://localhost:3002
npm run build:demo   # statische Vorschau in out/
```

## Aufbau

| Ort | Aufgabe |
| --- | --- |
| `src/components/hero` | Lkw, Schriftzug und Laufband |
| `src/components/contact` | Anfrageformular mit Prüfung |
| `src/lib/three` | Hilfen für das 3D-Modell |
| `src/lib/i18n` | Texte in drei Sprachen |
| `src/content` | Inhalte der Abschnitte |
| `public/models/truck.glb` | Das verkleinerte Lkw-Modell |

## Entscheidungen

- **Der Schriftzug sitzt auf dem Anhänger.** Er dreht sich mit dem Lkw und schwebt nicht darüber.
- **Das Modell ist verkleinert.** Die Ausgangsdatei hat 85 MB samt Innenraum, das wäre für eine Website zu viel.
- **Lädt das Modell nicht, bleibt die Seite benutzbar.** Statt des Lkws erscheint dann ein Ersatzbild.

Technik: Next.js, TypeScript, Three.js mit React Three Fiber, Tailwind CSS, Framer Motion.

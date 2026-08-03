// SPEEDY TL – isolierte Test-Route für Roadmap Phase 1 (Plan Abschnitt 9):
// "auf einer eigenen Test-Route einen simplen Platzhalter ... im Canvas
// rendern und rotieren lassen." Manuell in Chrome/Firefox/Safari,
// Desktop/Mobile prüfen, BEVOR mit Phase 2 (echtes GLB-Modell) weitergemacht
// wird. Kann nach erfolgreichem Phase-1-Test wieder entfernt werden, sobald
// Hero3DScene direkt auf der Startseite eingebunden ist.

import { Hero3DScene } from "@/components/hero/Hero3DScene";

export default function Test3DPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-6 py-16">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">
          Phase 1 – 3D-Grundgerüst-Test
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          Erwartet: eine navy Box rotiert sichtbar und flüssig. Bitte in
          Chrome, Firefox und Safari sowie auf einem echten Mobilgerät
          prüfen. Erst wenn das hier zuverlässig läuft, mit Phase 2
          weitermachen (Plan Abschnitt 9).
        </p>
      </div>
      <Hero3DScene />
    </main>
  );
}

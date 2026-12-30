"use client";

// SPEEDY TL – Hero3DScene.tsx – REDESIGN v3 / Roadmap Phase 2: das echte
// LKW-Modell (statt des Phase-1-Box-Platzhalters) in einer premium-dunklen
// "Royal Navy + Gold"-Studio-Umgebung, mit Kontaktschatten, sanftem
// Rim-Light in Markengold und ruhiger Pointer-Parallax.
//
// Alle bisherigen Safeguards bleiben erhalten (jeweils markiert):
//   1. Canvas-Container braucht explizite Höhe/Breite vom Elternelement.
//   2. Modell-Laden immer in <Suspense> mit sichtbarem Ladezustand.
//   3. WebGL-Kontextverlust abfangen statt dauerhaft schwarzem Canvas.
//   4. dpr-Obergrenze setzen ([1, 2]).
//   5. Fallback auf statisches Bild bei fehlendem WebGL / reduced-motion.
//   7. WICHTIG (Fix nach echtem Test in eurem Dev-Server): "prüfen, dann
//      laden" statt "laden, dann auffangen" – ein fehlendes
//      public/models/truck.glb (404) führte bei useGLTF zu einem
//      "Unhandled Runtime Error", den KEINE React Error Boundary abfangen
//      konnte (der Loader meldet Netzwerkfehler asynchron außerhalb von
//      Reacts Render-Zyklus). `useAssetExists` prüft die Datei per
//      HEAD-Request, BEVOR `TruckModel` (und damit `useGLTF`) überhaupt
//      gemountet wird – die Error Boundary bleibt als zusätzliche
//      Absicherung für andere Fehlerfälle (z.B. eine vorhandene, aber
//      defekte Datei) bestehen.
//   8. Bei einer Perspective-Kamera ist das HORIZONTALE Sichtfeld schmaler
//      als das per `fov` gesetzte VERTIKALE Sichtfeld, sobald der Container
//      ein schmaleres Seitenverhältnis hat als die Kamera erwartet. Der LKW
//      ist lang und flach; bei zu schmalem Container ragt seine volle Länge
//      über den Horizontal-Frustum hinaus und wird sichtbar angeschnitten
//      (bzw. wirkt riesig/nur noch die Räder sichtbar). Kamera weiter weg
//      bei kleinerem `fov` gibt mehr Randabstand, löst das Problem aber
//      NICHT grundsätzlich.
//   9. NEU (Fix "LKW verschwunden/riesig bei ~1280–1440px Breite"): eine
//      FESTE Pixel-Höhe (`h-[720px]` etc.) für den Container war der
//      eigentliche Fehler – sobald die Textspalte daneben eine feste Breite
//      bekam (Layout-Anpassung), schwankte die Container-BREITE stark mit
//      der Viewport-Breite, während die Höhe konstant blieb. Genau das
//      verändert das Seitenverhältnis und damit das horizontale Sichtfeld,
//      ohne dass die Kamera etwas davon "weiß". Fix: `aspect-[16/9]` statt
//      fixer Höhe – Breite UND Höhe skalieren jetzt IMMER im selben
//      Verhältnis mit, das Sichtfeld bleibt dadurch bei jeder
//      Viewport-/Spaltenbreite gleich, das Anschneiden kann strukturell
//      nicht mehr auftreten (unabhängig von künftigen Layout-Änderungen).

import { Suspense, useCallback, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { TruckModel } from "./TruckModel";
import { LoadingPlaceholder } from "./LoadingPlaceholder";
import { Hero3DFallback } from "./Hero3DFallback";
import { Hero3DErrorBoundary } from "./Hero3DErrorBoundary";
import { useWebglSupport } from "@/lib/three/useWebglSupport";
import { usePrefersReducedMotion } from "@/lib/three/usePrefersReducedMotion";
import { useAssetExists } from "@/lib/three/useAssetExists";

const MODEL_PATH = "/models/truck.glb";

export function Hero3DScene() {
  const webglSupported = useWebglSupport();
  const prefersReducedMotion = usePrefersReducedMotion();
  const modelExists = useAssetExists(MODEL_PATH);
  const [contextLost, setContextLost] = useState(false);

  // Safeguard 3: WebGL-Kontextverlust abfangen (z.B. Tab-Wechsel auf
  // schwachen Geräten) statt dauerhaft schwarzem Canvas.
  const handleContextLost = useCallback((event: Event) => {
    event.preventDefault();
    setContextLost(true);
  }, []);

  if (
    webglSupported === undefined ||
    prefersReducedMotion === undefined ||
    modelExists === undefined
  ) {
    return <Hero3DFallback reason="loading" />;
  }

  if (!webglSupported || prefersReducedMotion || contextLost || !modelExists) {
    return (
      <Hero3DFallback
        reason={
          contextLost
            ? "context-lost"
            : !webglSupported
              ? "no-webgl"
              : !modelExists
                ? "model-error"
                : "reduced-motion"
        }
      />
    );
  }

  return (
    // Safeguard 1 + 9: explizite Breite UND ein festes Seitenverhältnis
    // (statt fixer Höhe) auf dem Elternelement – die Höhe folgt jetzt immer
    // proportional der tatsächlichen Breite, das Kamera-Sichtfeld bleibt
    // dadurch bei jeder Spalten-/Viewport-Breite konsistent.
    <div className="relative aspect-[16/9] w-full max-h-[820px]">
      <Hero3DErrorBoundary>
        <Canvas
          // Safeguard 4: dpr-Obergrenze.
          dpr={[1, 2]}
          // Kamera-RICHTUNG (negatives X statt positivem) zeigt die Front
          // (Kühlergrill/Scheinwerfer) der Zugmaschine prominent im
          // Vordergrund statt der Trailer-Rückseite (Kundenfeedback: "ist
          // immer das hintere was gezeigt wird"). Distanz mehrfach anhand
          // eines vom Kunden gelieferten Referenzbilds nachjustiert (gleiche
          // Pose/Zoom, nur andere Farben/Hintergrund gewünscht: "soll am
          // ende so aussehen ausser farben") – möglichst nah dran, damit der
          // LKW das Canvas ähnlich stark ausfüllt wie in der Referenz, aber
          // nicht so nah, dass Kabine/Spiegel beim Hover-Drehen aus dem
          // Frustum laufen (per Screenshot-Sweep über eine volle Drehung
          // verifiziert – bei ~7.4 Kameradistanz schnitt es sichtbar an,
          // bei dieser Distanz nicht mehr).
          camera={{ position: [-5.22, 2.27, 6.84], fov: 32 }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              "webglcontextlost",
              handleContextLost,
              false
            );
          }}
        >
          {/* Royal-Studio-Lighting: dunkle Umgebungsreflexion + ein
              gerichtetes Gold-Streiflicht als Marken-Akzent (statt des alten
              hellen "Produktfoto"-Setups aus v1 – der Kunde will jetzt
              dunkel/premium statt hell). */}
          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 5, 3]} intensity={0.6} color="#8FA3D9" />
          <directionalLight position={[-4, 2, -3]} intensity={1.1} color="#C9A227" />
          <Environment files="/hdri/potsdamer_platz_1k.hdr" environmentIntensity={0.4} />

          <Suspense fallback={<LoadingPlaceholder />}>
            <TruckModel />
          </Suspense>

          <ContactShadows
            position={[0, 0, 0]}
            opacity={0.55}
            scale={14}
            blur={2.4}
            far={3}
            color="#000814"
          />
        </Canvas>
      </Hero3DErrorBoundary>
    </div>
  );
}

"use client";

import { useMemo } from "react";
import { Box3, Vector3, type Object3D } from "three";

export interface AutoFitResult {
  /** Verschiebung, die das Objekt auf den Ursprung zentriert (x/z) und auf
   * den Boden setzt (y=0 an der Unterkante der Bounding Box). */
  position: [number, number, number];
  /** Gleichmäßiger Skalierungsfaktor, sodass die größte Dimension exakt
   * `targetSize` erreicht. */
  scale: number;
  /** Größe der Bounding Box NACH Anwendung von `scale` (also in "Welt"-
   * Einheiten) – nützlich, um z.B. ein Label oberhalb des Objekts zu
   * platzieren, ohne die Rohgröße des Modells kennen zu müssen. */
  size: [number, number, number];
}

/**
 * SPEEDY TL – normalisiert ein geladenes 3D-Modell (GLB/FBX) unabhängig von
 * seinem ursprünglichen Pivot/Maßstab: zentriert es horizontal, setzt es auf
 * den Boden (y=0) und skaliert es gleichmäßig auf eine Zielgröße.
 *
 * Grund: weder das Truck- noch das Marokko-Karten-Modell konnten in dieser
 * Sandbox vorab geöffnet/inspiziert werden (kein Blender/FBX-Viewer, kein
 * Netzwerk für Konvertierungs-Tools) – ihre tatsächlichen Ursprungs-Einheiten
 * und Pivot-Punkte sind unbekannt. Statt eine Skalierung/Position zu raten
 * (und im schlimmsten Fall ein unsichtbares oder riesiges Objekt zu
 * riskieren), wird die Bounding Box zur Laufzeit im Browser berechnet – das
 * funktioniert zuverlässig unabhängig vom Ausgangsformat.
 */
export function useAutoFit(object: Object3D | undefined, targetSize: number): AutoFitResult {
  return useMemo(() => {
    if (!object) {
      return { position: [0, 0, 0], scale: 1, size: [0, 0, 0] };
    }

    const box = new Box3().setFromObject(object);
    const rawSize = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());

    const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z, 0.0001);
    const scale = targetSize / maxDim;

    // x/z zentrieren, y so verschieben, dass die Unterkante der Box (nach
    // Skalierung) bei 0 landet – das Objekt "steht" auf der Bodenebene.
    const position: [number, number, number] = [
      -center.x * scale,
      -box.min.y * scale,
      -center.z * scale,
    ];

    const size: [number, number, number] = [
      rawSize.x * scale,
      rawSize.y * scale,
      rawSize.z * scale,
    ];

    return { position, scale, size };
  }, [object, targetSize]);
}

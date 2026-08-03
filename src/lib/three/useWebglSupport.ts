"use client";

import { useEffect, useState } from "react";

/**
 * SPEEDY TL – erkennt, ob der Browser WebGL tatsächlich nutzbar hat (nicht
 * nur ob die API existiert: manche Geräte/Treiber blockieren WebGL trotz
 * vorhandener Klassen, z.B. via GPU-Blocklist). Plan Abschnitt 4: "Fallback:
 * kein WebGL verfügbar ... → hochwertiges statisches Bild zeigen statt der
 * 3D-Szene."
 *
 * Gibt `undefined` zurück, solange die Prüfung noch läuft (nur client-seitig
 * möglich, daher erst nach dem ersten Render bekannt) – so lässt sich ein
 * kurzes Aufblitzen des falschen Zustands vermeiden.
 */
export function useWebglSupport(): boolean | undefined {
  const [supported, setSupported] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}

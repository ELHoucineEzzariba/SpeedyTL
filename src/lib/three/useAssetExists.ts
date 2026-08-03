"use client";

import { useEffect, useState } from "react";

// Modul-weiter Cache: derselbe Pfad wird nicht bei jedem erneuten Mounten
// der Komponente erneut per HEAD-Request geprüft.
const cache = new Map<string, boolean>();

/**
 * SPEEDY TL – prüft per HEAD-Request, ob eine Datei unter `public/` (z.B.
 * `/models/truck.glb`) tatsächlich existiert, BEVOR eine R3F-Loader-Hook
 * (`useGLTF`/`useFBX`) darauf losgelassen wird.
 *
 * Hintergrund: ein fehlendes Modell (404) führt bei `useGLTF`/`useFBX` zu
 * einem "Unhandled Runtime Error" statt eines von React abfangbaren Fehlers
 * – der Loader meldet Netzwerkfehler über einen asynchronen `onError`-
 * Callback, der außerhalb von Reacts Render-Zyklus liegt. Eine React Error
 * Boundary (wie `Hero3DErrorBoundary`) kann das NICHT abfangen, das haben
 * echte Tests in eurem Next-Dev-Server bestätigt (404 auf
 * `/models/truck.glb` und `/models/morocco-map.fbx` führte trotz Error
 * Boundary zum Absturz-Overlay). Der einzige zuverlässige Fix: den Ladeversuch
 * gar nicht erst starten, wenn die Datei fehlt – "prüfen, dann laden" statt
 * "laden, dann auffangen".
 */
export function useAssetExists(url: string): boolean | undefined {
  const [exists, setExists] = useState<boolean | undefined>(() => cache.get(url));

  useEffect(() => {
    if (cache.has(url)) {
      setExists(cache.get(url));
      return;
    }

    let cancelled = false;

    fetch(url, { method: "HEAD" })
      .then((res) => {
        if (cancelled) return;
        cache.set(url, res.ok);
        setExists(res.ok);
      })
      .catch(() => {
        if (cancelled) return;
        cache.set(url, false);
        setExists(false);
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  return exists;
}

"use client";

import { useEffect, useState } from "react";

/**
 * SPEEDY TL – liest `prefers-reduced-motion` und hält sie live aktuell
 * (Nutzer kann die Systemeinstellung ändern, während die Seite offen ist).
 * Plan Abschnitt 4/6: bei aktivem reduced-motion wird die 3D-Szene durch ein
 * statisches Bild ersetzt statt zu rotieren.
 */
export function usePrefersReducedMotion(): boolean | undefined {
  const [prefers, setPrefers] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      setPrefers(false);
      return;
    }
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefers(mql.matches);

    const handler = (event: MediaQueryListEvent) => setPrefers(event.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return prefers;
}

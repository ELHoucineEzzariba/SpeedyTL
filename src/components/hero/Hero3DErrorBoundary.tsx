"use client";

import { Component, type ReactNode } from "react";
import { Hero3DFallback } from "./Hero3DFallback";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * SPEEDY TL – fängt Ladefehler des 3D-Modells ab (z.B. `public/models/
 * truck.glb` existiert noch nicht, weil die manuelle Blender-Export-Phase
 * aus dem README noch aussteht, oder eine defekte/zu große Datei). Ohne
 * diese Boundary würde `useGLTF` bei einem fehlgeschlagenen Laden die ganze
 * Seite zum Absturz bringen statt nur den Hero-Bereich – React-Three-Fiber
 * rendert innerhalb von Suspense, aber Lade-FEHLER (im Gegensatz zu
 * Lade-ZEIT) brauchen eine echte Error Boundary, kein `<Suspense>` allein.
 */
export class Hero3DErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    if (typeof console !== "undefined") {
      console.warn(
        "[SPEEDY TL] 3D-Modell konnte nicht geladen werden – prüfe, ob " +
          "public/models/truck.glb vorhanden ist (siehe README, Abschnitt " +
          "\"3D-Modell optimieren\"). Fehler:",
        error
      );
    }
  }

  render() {
    if (this.state.hasError) {
      return <Hero3DFallback reason="model-error" />;
    }
    return this.props.children;
  }
}

"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

/**
 * SPEEDY TL – Phase 1 Platzhalter-Objekt (Plan Abschnitt 9, Roadmap Phase 1):
 * bewusst eine simple Box, NICHT das finale Fahrzeug-/Frachtmodell. Zweck
 * dieser Phase ist ausschließlich, das 3D-Grundgerüst (Canvas-Größe,
 * Rendering, Rotation, Cross-Browser) isoliert abzusichern, bevor in Phase 2
 * das echte GLB-Modell eingebunden wird.
 */
export function RotatingPlaceholder() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    mesh.rotation.x += delta * 0.35;
    mesh.rotation.y += delta * 0.55;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1.6, 1.6, 1.6]} />
      {/* Navy-Grundfarbe mit leichtem Metallic/Glanz – "helles
          Studio-Produktfoto"-Look statt des alten dunklen Moods
          (Plan Abschnitt 2). */}
      <meshStandardMaterial color="#0B2545" metalness={0.15} roughness={0.35} />
    </mesh>
  );
}

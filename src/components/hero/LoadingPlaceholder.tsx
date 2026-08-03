"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

/**
 * SPEEDY TL – Suspense-Fallback INNERHALB des <Canvas>, während
 * `public/models/truck.glb` lädt. Muss ein Three.js-Element sein (kein
 * DOM/HTML), da React Three Fiber den Suspense-Baum innerhalb des Canvas
 * rendert. Ein rotierender Gold-Ring statt einer neutralen Kugel – dezentes,
 * aber sichtbares "lädt"-Signal im Marken-Akzent (Plan/README: "immer mit
 * sichtbarem Ladezustand, nicht stiller weißer Bildschirm").
 */
export function LoadingPlaceholder() {
  const ref = useRef<Mesh>(null);

  useFrame((_state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * 1.4;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[0.7, 0.035, 16, 64]} />
      <meshBasicMaterial color="#C9A227" wireframe />
    </mesh>
  );
}

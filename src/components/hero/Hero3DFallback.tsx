// SPEEDY TL – Fallback für die Hero-3D-Szene: greift, wenn WebGL nicht
// verfügbar ist, `prefers-reduced-motion` aktiv ist, der WebGL-Kontext
// verloren geht, oder das Modell nicht geladen werden konnte (z.B.
// `public/models/truck.glb` fehlt noch, siehe README).
//
// Premium-Look statt einer leeren Fläche: radialer Royal-Navy/Gold-Verlauf
// mit dem freigestellten Logo als ruhigem Zentrum – passt zum dunklen
// Redesign, auch ohne dass eine Fahrzeug-Fotografie vorliegt.
//
// TODO: sobald ein hochwertiges STATISCHES FOTO des LKW vorliegt (z.B. ein
// Render-Export aus Blender), kann es hier zusätzlich referenziert werden
// (`/images/hero/vehicle-static.jpg`) – aktuell bewusst neutral gehalten.

type FallbackReason =
  | "loading"
  | "no-webgl"
  | "reduced-motion"
  | "context-lost"
  | "model-error";

const MESSAGE: Record<Exclude<FallbackReason, "loading">, string> = {
  "no-webgl": "Aperçu 3D non disponible sur cet appareil.",
  "reduced-motion": "Animation désactivée selon vos préférences système.",
  "context-lost": "L'aperçu 3D a été interrompu et n'a pas pu reprendre.",
  "model-error": "Aperçu 3D momentanément indisponible.",
};

export function Hero3DFallback({ reason = "no-webgl" }: { reason?: FallbackReason }) {
  // Gleiches Seitenverhältnis wie Hero3DScene.tsx (Safeguard 9) statt fixer
  // Höhe – sonst würde der Wechsel zwischen echter Szene und diesem
  // Fallback (z.B. bei WebGL-Kontextverlust) die Container-Höhe springen
  // lassen.
  return (
    <div className="relative flex aspect-[16/9] w-full max-h-[720px] items-center justify-center overflow-hidden rounded-card border border-border bg-bg-subtle bg-royal-radial">
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 45%, rgba(201,162,39,0.14) 0%, rgba(201,162,39,0) 70%)",
        }}
      />
      <img
        src="/images/brand/logo-mark-gold.png"
        alt="SPEEDY TL"
        className="relative h-24 w-24 opacity-90 sm:h-32 sm:w-32"
      />
      {reason !== "loading" && (
        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-medium text-text-secondary">
          {MESSAGE[reason]}
        </p>
      )}
    </div>
  );
}

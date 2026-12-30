"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Text, Image as DreiImage } from "@react-three/drei";
import type { Group } from "three";
import { useAutoFit } from "@/lib/three/useAutoFit";

/** Minimale Form von troika-three-text's `Text$1`-Instanz, wie sie
 * `onSync` unten übergeben bekommt – nur das Feld, das wir brauchen. */
interface TroikaTextLike {
  textRenderInfo?: { blockBounds: [number, number, number, number] } | null;
}

const MODEL_PATH = "/models/truck.glb";
// Zugeschnittene Variante statt logo-mark-gold.png: das Original hat ca. 30%
// transparenten Leerraum rund um die Marke (für Favicon/App-Icon-Sicherheits-
// zonen gedacht), was die Marke auf der Anhänger-Fläche kleiner und weniger
// exakt zentriert wirken ließ, als es die feste quadratische Textur-Ebene
// vermuten ließ. logo-mark-gold-tight.png ist auf den sichtbaren Inhalt
// zugeschnitten (825×638px, Seitenverhältnis ~1.293), die Ebene unten nutzt
// dasselbe Seitenverhältnis statt einer quadratischen Fläche.
const LOGO_PATH = "/images/brand/logo-mark-gold-tight.png";
const LOGO_ASPECT = 825 / 638;
// Nochmal größer (war 3.3, dann 4.2) – Kundenwunsch: der LKW soll noch
// prominenter wirken. Kamera-Distanz in Hero3DScene wurde NUR leicht
// mitangepasst (nicht proportional – das würde den Größengewinn perspektivisch
// wieder aufheben), damit noch genug Rand zum Frustum bleibt.
export const TARGET_SIZE = 6.8;

/**
 * SPEEDY TL – Phase 2 / Redesign v3: das echte LKW-Modell (aus
 * `Long-Haul+Truck.zip` / `fh16.fbx`, vom Kunden bereitgestellt und selbst zu
 * `truck.glb` konvertiert). `useAutoFit` zentriert/skaliert das Modell
 * unabhängig vom Ausgangsformat (siehe dortige Begründung) und liefert
 * zusätzlich die tatsächliche, skalierte Bounding-Box-Größe (`size`) zurück –
 * genau die wird hier gebraucht, um den Firmenschriftzug plausibel AUF dem
 * Anhänger zu platzieren.
 *
 * Struktur: eine ÄUSSERE Gruppe übernimmt die Rotation (das "Drehteller"-
 * Verhalten inkl. Pointer-Parallax), eine INNERE Gruppe das Auto-Fit
 * (Position/Skalierung des Modells selbst).
 *
 * Schriftzug-Logik ("SPEEDY TL soll auf den Anhänger geschrieben werden,
 * nicht über dem LKW schweben"): der frühere Ansatz (`Billboard`, Text
 * schwebt fix über dem Fahrzeug und dreht sich NICHT mit) wurde ersetzt.
 * Da die genauen UV-Koordinaten/Flächen des Trailers im gelieferten Modell
 * nicht bekannt sind, wird stattdessen aus der Bounding Box abgeleitet,
 * welche der beiden horizontalen Achsen (X/Z) die LÄNGSACHSE des LKWs ist
 * (die längere von beiden) – die andere, kürzere Achse ist dann die
 * QUERACHSE, an deren beiden Enden die große, flache Seitenfläche des
 * Anhängers liegt (dort, wo bei echten LKWs die Firmenbeschriftung sitzt).
 * Der Text wird auf BEIDEN Seiten des Anhängers platziert (wie bei echter
 * LKW-Beschriftung üblich) und direkt in der rotierenden Gruppe geparkt
 * (kein Billboard mehr) – er dreht sich jetzt physisch mit dem Fahrzeug mit,
 * wie eine echte Aufschrift.
 *
 * Falls die Heuristik beim tatsächlichen Modell die falsche Achse als
 * Längsachse errät (nicht visuell aus dieser Sandbox prüfbar), reicht es,
 * `FORCE_LENGTH_AXIS` unten auf `"x"` oder `"z"` zu setzen, um es manuell zu
 * erzwingen.
 *
 * Bewegung bewusst dezent (EL-Prinzip "Premium means restraint"): KEINE
 * dauerhafte Grundrotation mehr (Kundenwunsch: "lkw soll nicht für immer
 * rumdrehen") – der LKW steht still, bis der Mauszeiger über dem Canvas
 * schwebt, dann dreht er sich langsam seitlich (Y-Achse) und schwingt beim
 * Verlassen sanft zurück in die Ausgangsstellung, statt abrupt zu stoppen.
 */

// Manueller Override, falls die Auto-Erkennung (längere Achse = Länge) beim
// echten Modell danebenliegt. `null` = automatisch erkennen.
const FORCE_LENGTH_AXIS: "x" | "z" | null = null;

export function TruckModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const { position, scale, size } = useAutoFit(scene, TARGET_SIZE);
  const group = useRef<Group>(null);
  // Ref statt useState: der Hover-Status wird nur innerhalb von `useFrame`
  // gelesen, ein State-Update pro Pointer-Ereignis würde hier nur unnötige
  // Re-Renders auslösen.
  const hovered = useRef(false);

  // Exakte halbe Breite von "SPEEDY TL" in Welteinheiten, gemessen über
  // troika-three-text's `onSync` (liefert `textRenderInfo.blockBounds` erst
  // NACH dem Laden der Schrift/Layout – vorher `null`). Zwei geschätzte
  // Versionen zuvor lagen daneben (einmal zu groß → Logo landete in der
  // gerundeten Übergangszone zur Zugmaschine, einmal zu klein → Logo
  // überlappte den Text) – eine Schätzung reicht hier einfach nicht,
  // deshalb jetzt die tatsächlich gerenderte Breite statt eines Faktors.
  const [textHalfWidth, setTextHalfWidth] = useState<number | null>(null);
  const handleTextSync = (mesh: unknown) => {
    const bounds = (mesh as TroikaTextLike).textRenderInfo?.blockBounds;
    if (bounds) setTextHalfWidth((bounds[2] - bounds[0]) / 2);
  };

  const trailerText = useMemo(() => {
    const lengthAxis = FORCE_LENGTH_AXIS ?? (size[0] >= size[2] ? "x" : "z");
    const lengthSize = lengthAxis === "x" ? size[0] : size[2];
    const widthSize = lengthAxis === "x" ? size[2] : size[0];
    // Kleiner Sicherheitsabstand von der Modelloberfläche, damit der Text
    // nicht mit der Geometrie selbst z-fightet.
    const widthOffset = widthSize / 2 + Math.max(widthSize * 0.015, 0.015);
    const textHeight = size[1] * 0.6;
    const fontSize = Math.min(lengthSize * 0.13, size[1] * 0.38);
    const logoHeight = fontSize * 1.15;
    const logoWidth = logoHeight * LOGO_ASPECT;
    const logoGap = fontSize * 0.35;
    // Bis zum ersten `onSync` (ein Frame) eine vorsichtig GROSSZÜGIGE
    // Schätzung als Fallback, damit kein sichtbares Überlappen aufblitzt –
    // sobald `textHalfWidth` gemessen ist, ersetzt der echte Wert sie.
    const halfWidth = textHalfWidth ?? fontSize * 3;
    const logoAlongOffset = halfWidth + logoGap + logoWidth / 2;

    // Seite A: positive Querachse, Seite B: negative Querachse – so ist der
    // Schriftzug aus praktisch jedem Drehwinkel irgendwann sichtbar, genau
    // wie bei einer echten beidseitigen LKW-Beschriftung. Die Länge-Achsen-
    // Koordinate bleibt für Text auf beiden Seiten `0` (mittig) – das Logo
    // nutzt denselben, nicht gespiegelten Vorzeichen-Slot, damit es auf
    // BEIDEN Seiten konsistent "vor" (links von) dem Schriftzug erscheint,
    // statt bei einer Seite spiegelverkehrt zu landen.
    if (lengthAxis === "x") {
      return {
        fontSize,
        logoWidth,
        logoHeight,
        sides: [
          {
            textPosition: [0, textHeight, widthOffset] as [number, number, number],
            logoPosition: [-logoAlongOffset, textHeight, widthOffset] as [number, number, number],
            rotationY: 0,
          },
          {
            textPosition: [0, textHeight, -widthOffset] as [number, number, number],
            logoPosition: [-logoAlongOffset, textHeight, -widthOffset] as [number, number, number],
            rotationY: Math.PI,
          },
        ],
      };
    }
    return {
      fontSize,
      logoWidth,
      logoHeight,
      sides: [
        {
          textPosition: [widthOffset, textHeight, 0] as [number, number, number],
          logoPosition: [widthOffset, textHeight, -logoAlongOffset] as [number, number, number],
          rotationY: Math.PI / 2,
        },
        {
          textPosition: [-widthOffset, textHeight, 0] as [number, number, number],
          logoPosition: [-widthOffset, textHeight, -logoAlongOffset] as [number, number, number],
          rotationY: -Math.PI / 2,
        },
      ],
    };
  }, [size, textHalfWidth]);

  useFrame((_state, delta) => {
    const g = group.current;
    if (!g) return;

    if (hovered.current) {
      // Kundenwunsch: "lkw soll nicht für immer rumdrehen sondern erst wenn
      // man mit maus drauf hovern dann dreht seitlich aber langsam" – keine
      // Dauerrotation mehr, der LKW dreht sich nur, solange `hovered` (per
      // Pointer-Events auf der unsichtbaren Hitbox unten) wahr ist.
      g.rotation.y += delta * 0.16;
    } else if (g.rotation.y !== 0) {
      // Kundenwunsch: "immer vorne zeigen zuerst" – statt beim Verlassen
      // einfach irgendwo (ggf. auf der unbeschrifteten Rückseite) stehen zu
      // bleiben, schwingt der LKW sanft zurück in seine ursprüngliche
      // Frontalstellung (rotation.y = 0). Kürzester Weg dorthin: erst auf
      // (-π, π] normalisieren, dann Richtung 0 easen, damit er nie den
      // "langen Weg" herum dreht.
      const normalized = ((g.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
      const next = normalized - normalized * Math.min(delta * 2.2, 1);
      g.rotation.y = Math.abs(next) < 0.001 ? 0 : next;
    }
  });

  return (
    <group ref={group}>
      {/* Unsichtbare Hitbox statt Hover-Events direkt auf dem LKW-Mesh:
          das importierte GLB kann aus vielen einzelnen Meshes mit kleinen
          Lücken dazwischen bestehen, was beim Überqueren dieser Lücken zu
          kurzzeitigem "pointerout → pointerover"-Geflacker führen würde.
          Eine einzelne Box über die gesamte (per useAutoFit gemessene)
          Bounding-Box deckt Modell + Beschriftung lückenlos ab. `visible`
          bleibt `true` (sonst würde three.js sie beim Raycasting
          überspringen), `opacity={0}` macht sie trotzdem unsichtbar. */}
      <mesh
        position={[0, size[1] / 2, 0]}
        onPointerOver={() => {
          hovered.current = true;
        }}
        onPointerOut={() => {
          hovered.current = false;
        }}
      >
        <boxGeometry args={[size[0], size[1], size[2]]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <group position={position} scale={scale}>
        <primitive object={scene} />
      </group>

      {trailerText.sides.map((side, index) => (
        <group key={index}>
          <DreiImage
            url={LOGO_PATH}
            position={side.logoPosition}
            rotation-y={side.rotationY}
            scale={[trailerText.logoWidth, trailerText.logoHeight]}
            transparent
            toneMapped={false}
          />
          <Text
            position={side.textPosition}
            rotation-y={side.rotationY}
            fontSize={trailerText.fontSize}
            color="#F3E3AB"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.1}
            font="/fonts/Inter-Bold.ttf"
            onSync={handleTextSync}
          >
            SPEEDY TL
          </Text>
        </group>
      ))}
    </group>
  );
}

// KEIN `useGLTF.preload(MODEL_PATH)` auf Modul-Ebene mehr: das würde den
// Ladeversuch schon beim Import dieser Datei starten – unabhängig davon, ob
// `Hero3DScene` die Existenz der Datei vorher geprüft hat. Bei fehlendem
// `truck.glb` (404) hätte genau das den "Unhandled Runtime Error" ausgelöst,
// den ihr in eurem Dev-Server gesehen habt. `Hero3DScene` mountet
// `TruckModel` jetzt erst, nachdem `useAssetExists` die Datei bestätigt hat
// – das reicht als "Preload", das Modell beginnt in genau dem Moment zu
// laden, in dem klar ist, dass es das auch kann.

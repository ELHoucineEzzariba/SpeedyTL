// SPEEDY TL – Kundenlogo-Marquee, direkt unter dem 3D-LKW im Hero platziert
// ("die Kunden sollen gezeigt werden ... in einem beweglichen Slider unter
// dem 3D LKW"). Endlos-Scroll per CSS-Keyframe (`.animate-speedy-marquee`,
// definiert in `globals.css`): die Logo-Liste wird zweimal gerendert und
// exakt um die Breite EINES Satzes verschoben (`translateX(-50%)`) – dadurch
// entsteht eine nahtlose Schleife ohne JS-Ticker.
//
// Die Animation ist bewusst als reines CSS in globals.css definiert statt
// über tailwind.config.ts (siehe Kommentar dort) und läuft IMMER, auch bei
// `prefers-reduced-motion` – auf ausdrücklichen Wunsch des Kunden ("langsam
// bewegen lassen"), und vertretbar, weil eine gleichmäßige, langsame
// Horizontalbewegung ein sehr geringes Bewegungsrisiko hat.
//
// Jedes Logo sitzt in einer neutralen, leicht transluzenten Chip-Karte:
// die Original-Logos haben höchst unterschiedliche Hintergründe (weiß,
// Gold-Verlauf bei DHL, Navy-Block bei Stellantis) – die Chip-Karte
// vereinheitlicht die Präsentation, ohne die Original-Markenfarben zu
// verändern. Graustufen→Farbe beim Hover als dezentes Interaktions-Detail.
// Redesign v3: Chip nutzt jetzt `.glass-light` (globals.css) statt eines
// soliden `bg-on-light-bg/95` – bleibt hell/lesbar für die Logos, wirkt
// aber wie eine Glasscheibe auf dem dunklen Hintergrund statt einer
// undurchsichtigen Karte.

import { CLIENTS } from "@/content/clients";
import { DEMO } from "@/lib/demo";

const STAEDTE = ["Tanger", "Tétouan", "Kénitra", "Rabat", "Casablanca", "Settat", "Marrakech", "Agadir", "Meknès", "Fès"];

export function ClientLogoMarquee() {
  if (DEMO) {
    return (
      <div className="w-full overflow-hidden">
        <ul className="animate-speedy-marquee flex w-max items-center">
          {[...STAEDTE, ...STAEDTE].map((stadt, index) => (
            <li
              key={`${stadt}-${index}`}
              aria-hidden={index >= STAEDTE.length}
              className="flex items-center text-xl font-semibold text-text-primary sm:text-2xl"
            >
              {stadt}
              <span className="mx-5 h-px w-12 bg-gold-500 sm:w-20" />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const track = [...CLIENTS, ...CLIENTS];

  return (
    <div
      className="group relative w-full overflow-hidden"
      role="region"
      aria-label="Nos clients"
    >
      {/* Fade-Ausblendung an den Rändern statt eines harten Schnitts. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent sm:w-24" />

      <div className="animate-speedy-marquee flex w-max items-center gap-4 sm:gap-6">
        {track.map((client, index) => (
          <div
            key={`${client.id}-${index}`}
            className="glass-light flex h-16 w-32 shrink-0 items-center justify-center rounded-xl px-4 sm:h-20 sm:w-40"
            title={client.name}
          >
            <img
              src={client.logo}
              alt={client.name}
              className="max-h-10 max-w-full object-contain opacity-80 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:max-h-12"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

const STAEDTE = ["Tanger", "Tétouan", "Kénitra", "Rabat", "Casablanca", "Settat", "Marrakech", "Agadir", "Meknès", "Fès"];

/** Laufband mit Städten unter dem Lkw. Die Liste steht doppelt da, damit die Schleife nahtlos ist. */
export function CityMarquee() {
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

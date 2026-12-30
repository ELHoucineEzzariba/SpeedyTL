/**
 * `npm run build:demo` erzeugt eine statische Vorschau in `out/`:
 * ohne Kontaktdaten, ohne Kundenlogos, und das Formular verschickt nichts.
 * Dateien auf `.ts` (die API-Route) sind dort keine Seiten, weil es keinen Server gibt.
 * @type {import('next').NextConfig}
 */
const demo = process.env.NEXT_PUBLIC_DEMO === "1";

const nextConfig = {
  reactStrictMode: true,
  ...(demo && {
    output: "export",
    trailingSlash: true,
    pageExtensions: ["tsx", "jsx"],
    images: { unoptimized: true },
  }),
};

export default nextConfig;

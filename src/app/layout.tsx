import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vértice Motors — Conduce tu próxima historia",
  description: "Concesionario premium de vehículos. Sedán, pickup, deportivo, eléctrico, moto y hatchback. 4 sucursales en España.",
  openGraph: {
    title: "Vértice Motors",
    description: "Concesionario premium multimarca. 4 sucursales en España.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

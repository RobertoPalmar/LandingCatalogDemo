"use client";

import type { Location } from "@/lib/types";
import { IconClock, IconMapPin, IconPhone } from "@/components/icons";

export function LocationCard({ loc }: { loc: Location }) {
  return (
    <a className="location-card" href="#" onClick={(e) => e.preventDefault()}>
      <div className="location-map">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id={`grid-${loc.id}`} width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill={`url(#grid-${loc.id})`} />
          <path d={`M 0 ${30 + loc.ubicacion.y / 5} Q 25 ${20 + loc.ubicacion.x / 4}, 50 ${30 + loc.ubicacion.y / 6} T 100 ${30 + loc.ubicacion.x / 3}`} stroke="rgba(255,255,255,0.06)" strokeWidth="2" fill="none" />
          <path d={`M ${10 + loc.ubicacion.x / 5} 0 L ${30 + loc.ubicacion.y / 4} 100`} stroke="rgba(255,255,255,0.05)" strokeWidth="1" fill="none" />
          <path d={`M ${50 + loc.ubicacion.y / 3} 0 L ${60 + loc.ubicacion.x / 4} 100`} stroke="rgba(255,255,255,0.05)" strokeWidth="1" fill="none" />
        </svg>
        <div className="location-pin" style={{ left: `${loc.ubicacion.x}%`, top: `${loc.ubicacion.y}%` }} />
      </div>
      <div className="location-info">
        <h3 className="name">{loc.nombre}</h3>
        <div className="row"><IconMapPin /><span>{loc.direccion}</span></div>
        <div className="row"><IconClock /><span>{loc.horario}</span></div>
        <div className="row"><IconPhone /><span>{loc.telefono}</span></div>
      </div>
    </a>
  );
}

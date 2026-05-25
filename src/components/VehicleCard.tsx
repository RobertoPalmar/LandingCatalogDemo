import Link from "next/link";
import type { Vehicle } from "@/lib/types";
import { formatKm, formatPrice, badgeLabel } from "@/lib/helpers";
import { Placeholder } from "@/components/Placeholder";
import { IconArrowRight, IconFuel, IconGauge, IconTransmission } from "@/components/icons";

export function VehicleCard({ v }: { v: Vehicle }) {
  const badgeAccent = v.badge === "oferta" || v.badge === "nuevo";
  return (
    <Link className="vehicle-card" href={`/catalogo/${v.id}`}>
      <div className="media">
        {v.imagen
          ? <img src={v.imagen} alt={`${v.marca} ${v.modelo}`} loading="lazy" />
          : <Placeholder tipo={v.tipo} label={v.modelo} corner={v.marca} />
        }
        {v.badge ? <div className={`vbadge ${badgeAccent ? "accent" : ""}`}>{badgeLabel(v.badge)}</div> : null}
      </div>
      <div className="body">
        <div className="brand-line"><span>{v.marca}</span><span>{v.anio}</span></div>
        <h3 className="name">{v.modelo}</h3>
        <div className="specs-row">
          <span><IconGauge />{formatKm(v.km)}</span>
          <span><IconTransmission />{v.transmision === "automatica" ? "Auto." : "Manual"}</span>
          <span><IconFuel />{v.combustible}</span>
        </div>
        <div className="price-row">
          <div className="price">{formatPrice(v.precio)}</div>
          <div className="cta"><IconArrowRight /></div>
        </div>
      </div>
    </Link>
  );
}

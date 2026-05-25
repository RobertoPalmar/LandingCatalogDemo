"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { VehicleCard } from "@/components/VehicleCard";
import { Placeholder } from "@/components/Placeholder";
import {
  IconArrowRight, IconCalendar, IconCheck, IconDoor, IconDrivetrain,
  IconEngine, IconFuel, IconGauge, IconPalette, IconTransmission, IconUser, IconWhatsapp
} from "@/components/icons";
import { VEHICLES } from "@/lib/data/vehicles";
import { loadVehicles } from "@/lib/storage";
import { formatKm, formatPrice, transLabel, typeLabel } from "@/lib/helpers";
import type { Vehicle } from "@/lib/types";

const ANGLES = ["Frontal 3/4", "Lateral", "Trasera 3/4", "Interior", "Salpicadero"];

export function DetailClient({ id, initial }: { id: string; initial: Vehicle }) {
  const [vehicle, setVehicle] = useState<Vehicle>(initial);
  const [all, setAll] = useState<Vehicle[]>(VEHICLES);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const list = loadVehicles();
    setAll(list);
    const found = list.find((v) => v.id === id);
    if (found) setVehicle(found);
  }, [id]);

  const similar = useMemo(() => {
    const sameCat = all.filter((v) => v.id !== vehicle.id && (v.tipo === vehicle.tipo || v.marca === vehicle.marca));
    const pool = all.filter((v) => v.id !== vehicle.id && !sameCat.includes(v));
    return [...sameCat, ...pool].slice(0, 4);
  }, [all, vehicle]);

  const financing = Math.round(vehicle.precio / 72);

  return (
    <main className="container">
      <div style={{ paddingTop: 130, paddingBottom: 16 }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fg-dim)" }}>
          <Link href="/" style={{ color: "inherit" }}>Inicio</Link>
          <span style={{ margin: "0 8px", opacity: 0.4 }}>/</span>
          <Link href="/catalogo" style={{ color: "inherit" }}>Catálogo</Link>
          <span style={{ margin: "0 8px", opacity: 0.4 }}>/</span>
          <span style={{ color: "var(--fg-muted)" }}>{typeLabel(vehicle.tipo)} · {vehicle.marca} {vehicle.modelo}</span>
        </div>
      </div>

      <div className="detail-layout" style={{ paddingTop: 0 }}>
        <div>
          <div className="gallery">
            <div className="gallery-main">
              {vehicle.imagen
                ? <img src={vehicle.imagen} alt={`${vehicle.marca} ${vehicle.modelo}`} />
                : <Placeholder tipo={vehicle.tipo} label={ANGLES[activeIdx]} corner={vehicle.marca} />
              }
            </div>
            <div className="gallery-thumbs">
              {ANGLES.map((a, i) => (
                <div
                  key={i}
                  className={`gallery-thumb ${i === activeIdx ? "active" : ""}`}
                  onClick={() => setActiveIdx(i)}
                >
                  {vehicle.imagen
                    ? <img src={vehicle.imagen} alt={a} />
                    : <Placeholder tipo={vehicle.tipo} label={`#${i + 1}`} corner={vehicle.marca} />
                  }
                </div>
              ))}
            </div>
          </div>

          <div className="specs-grid">
            <div className="spec-cell">
              <div className="ico"><IconGauge /></div>
              <div className="v mono">{formatKm(vehicle.km)}</div>
              <div className="l">Kilometraje</div>
            </div>
            <div className="spec-cell">
              <div className="ico"><IconTransmission /></div>
              <div className="v">{transLabel(vehicle.transmision)}</div>
              <div className="l">Transmisión</div>
            </div>
            <div className="spec-cell">
              <div className="ico"><IconFuel /></div>
              <div className="v">{vehicle.combustible}</div>
              <div className="l">Combustible</div>
            </div>
            <div className="spec-cell">
              <div className="ico"><IconEngine /></div>
              <div className="v">{vehicle.motor}</div>
              <div className="l">Motor</div>
            </div>
            <div className="spec-cell">
              <div className="ico"><IconPalette /></div>
              <div className="v">{vehicle.color}</div>
              <div className="l">Color</div>
            </div>
            <div className="spec-cell">
              <div className="ico"><IconDrivetrain /></div>
              <div className="v">{vehicle.traccion}</div>
              <div className="l">Tracción</div>
            </div>
            <div className="spec-cell">
              <div className="ico"><IconDoor /></div>
              <div className="v">{vehicle.puertas}</div>
              <div className="l">Puertas</div>
            </div>
            <div className="spec-cell">
              <div className="ico"><IconCalendar /></div>
              <div className="v">{vehicle.anio}</div>
              <div className="l">Año</div>
            </div>
          </div>

          <section style={{ margin: "48px 0" }}>
            <div className="eyebrow"><span className="dot" />Descripción</div>
            <h2 className="display h3" style={{ margin: "14px 0 16px" }}>El detalle.</h2>
            <p className="muted" style={{ fontSize: 17, lineHeight: 1.7, maxWidth: 680 }}>{vehicle.descripcion}</p>
          </section>

          <section style={{ margin: "56px 0" }}>
            <div className="eyebrow"><span className="dot" />Equipamiento incluido</div>
            <h2 className="display h3" style={{ margin: "14px 0 24px" }}>Lo que viene de fábrica.</h2>
            <div className="equip-grid">
              {vehicle.equipamiento.map((e, i) => (
                <div key={i} className="equip-item">
                  <IconCheck />
                  <span>{e}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="detail-side">
          <div className="detail-title-block">
            <div
              className="brand-line mono"
              style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--fg-dim)", display: "flex", justifyContent: "space-between" }}
            >
              <span>{vehicle.marca}</span>
              <span>{vehicle.anio}</span>
            </div>
            <h1 className="display" style={{ fontSize: 38, lineHeight: 1.05, margin: "10px 0 0" }}>{vehicle.modelo}</h1>
            <div className="muted" style={{ marginTop: 8, fontSize: 14 }}>
              <span>{typeLabel(vehicle.tipo)}</span> · <span className="mono">{formatKm(vehicle.km)}</span>
            </div>

            <div className="divider" />

            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--fg-dim)" }}>Precio</div>
            <div className="price mono">{formatPrice(vehicle.precio)}</div>
            <div className="muted" style={{ fontSize: "12.5px", marginTop: 4 }}>
              Financiación desde <span className="mono">€{financing.toLocaleString("es-ES")}/mes</span>
            </div>

            <div className="cta-stack">
              <button className="btn btn-primary">
                <IconCalendar />
                Agendar prueba de manejo
              </button>
              <button className="btn btn-ghost">
                <IconUser />
                Contactar vendedor
              </button>
              <button className="btn btn-ghost" style={{ borderColor: "#25D366", color: "#25D366" }}>
                <IconWhatsapp />
                WhatsApp directo
              </button>
            </div>
          </div>

          <div style={{ padding: 22, border: "1px solid var(--border-subtle)", borderRadius: "var(--r-lg)", background: "var(--bg-1)" }}>
            <h4 className="display" style={{ fontSize: 18, margin: "0 0 14px" }}>Incluye en todas las unidades</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: "13.5px", color: "var(--fg-muted)" }}>
              {["Revisión de 120 puntos", "Garantía 12 meses incluida", "Historial verificado", "Devolución en 7 días"].map((t) => (
                <div key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ color: "var(--accent)", marginTop: 2, display: "inline-flex" }}><IconCheck width={16} height={16} /></span>
                  <div>{t}</div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <section className="section" style={{ paddingBottom: 128 }}>
        <div className="section-head">
          <div className="title">
            <div className="eyebrow"><span className="dot" />Te puede interesar</div>
            <h2 className="display h3" style={{ marginTop: 12 }}>Vehículos similares.</h2>
          </div>
          <Link className="btn btn-ghost" href="/catalogo">
            Ver catálogo completo
            <IconArrowRight />
          </Link>
        </div>
        <div className="vehicle-grid">
          {similar.map((v) => <VehicleCard key={v.id} v={v} />)}
        </div>
      </section>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IconArrowRight, IconX } from "@/components/icons";

const PROMO_KEY = "vertice_promo_dismissed_v1";

export function PromoModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (sessionStorage.getItem(PROMO_KEY) === "1") return;
    } catch {}
    const t = setTimeout(() => {
      setOpen(true);
      document.body.style.overflow = "hidden";
    }, 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  function close() {
    setOpen(false);
    document.body.style.overflow = "";
    try { sessionStorage.setItem(PROMO_KEY, "1"); } catch {}
  }

  return (
    <div
      className={`promo-backdrop ${open ? "open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-title"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="promo">
        <button className="promo-close" aria-label="Cerrar promoción" onClick={close}>
          <IconX />
        </button>

        <div className="promo-banner">
          <span className="tag">Oferta limitada</span>
          <span className="mono" style={{ fontSize: "10.5px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--fg-dim)" }}>Diciembre 2026</span>
        </div>

        <div className="promo-body">
          <div className="promo-eyebrow">Campaña Fin de Año</div>
          <h2 id="promo-title" className="promo-headline">
            <span className="num">2,9%</span>
            TAE en financiación
          </h2>
          <p className="promo-sub">
            Hasta el 31 de diciembre, financia tu próximo vehículo con un 2,9% TAE en plazos de 36 a 60 meses. Sin entrada mínima y con tasación gratuita de tu coche actual.
          </p>

          <div className="promo-meta">
            <div className="promo-meta-item"><div className="l">Entrada</div><div className="v">Desde 0€</div></div>
            <div className="promo-meta-item"><div className="l">Plazo</div><div className="v">36–60 meses</div></div>
            <div className="promo-meta-item"><div className="l">Tasación</div><div className="v">Gratuita</div></div>
          </div>

          <div className="promo-ctas">
            <Link className="btn btn-primary" href="/catalogo" onClick={close}>
              Ver catálogo
              <IconArrowRight />
            </Link>
            <button className="btn btn-ghost" onClick={close}>Más tarde</button>
          </div>

          <div className="promo-fine">Sujeto a aprobación · TIN 2,5% · Ejemplo: 25.000€ a 60 meses</div>
        </div>
      </div>
    </div>
  );
}

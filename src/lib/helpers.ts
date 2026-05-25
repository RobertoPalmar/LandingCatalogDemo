import type { Tipo, Badge } from "@/lib/types";

export function formatPrice(p: number): string {
  return "€" + p.toLocaleString("es-ES");
}

export function formatKm(km: number): string {
  return km.toLocaleString("es-ES") + " km";
}

export function typeLabel(t: Tipo): string {
  const map: Record<Tipo, string> = {
    moto: "Moto",
    sedan: "Sedán",
    pickup: "Pickup",
    deportivo: "Deportivo",
    electrico: "Eléctrico",
    hatchback: "Hatchback"
  };
  return map[t] || t;
}

export function badgeLabel(b: Badge): string {
  if (!b) return "";
  const map: Record<NonNullable<Badge>, string> = {
    nuevo: "Nuevo",
    oferta: "Oferta",
    "pocas-unidades": "Pocas unidades"
  };
  return map[b] || b;
}

export function transLabel(t: "automatica" | "manual"): string {
  return t === "automatica" ? "Automática" : "Manual";
}

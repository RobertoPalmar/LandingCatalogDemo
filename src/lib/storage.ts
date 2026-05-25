import type { Vehicle } from "@/lib/types";
import { VEHICLES } from "@/lib/data/vehicles";

export const STORAGE_KEY = "vertice_admin_vehicles_v1";
export const AUTH_KEY = "vertice_admin_authed_v1";

export function loadVehicles(): Vehicle[] {
  if (typeof window === "undefined") return VEHICLES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr) && arr.length) return arr as Vehicle[];
    }
  } catch {}
  return VEHICLES;
}

export function saveVehicles(arr: Vehicle[]): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    return true;
  } catch {
    return false;
  }
}

export function resetVehicles(): void {
  if (typeof window === "undefined") return;
  try { window.localStorage.removeItem(STORAGE_KEY); } catch {}
}

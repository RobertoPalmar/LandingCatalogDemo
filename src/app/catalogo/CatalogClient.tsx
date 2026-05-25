"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { VehicleCard } from "@/components/VehicleCard";
import { RangeSlider } from "@/components/RangeSlider";
import { IconSearch, IconX } from "@/components/icons";
import { VEHICLES } from "@/lib/data/vehicles";
import { loadVehicles } from "@/lib/storage";
import { typeLabel } from "@/lib/helpers";
import type { Tipo, Vehicle } from "@/lib/types";

const PRICE_MAX = 150000;
const KM_MAX = 30000;
const ALL_TIPOS: Tipo[] = ["moto", "sedan", "pickup", "deportivo", "electrico", "hatchback"];
type Sort = "featured" | "price-asc" | "price-desc" | "year-desc" | "km-asc";

export function CatalogClient() {
  const sp = useSearchParams();
  const initialTipo = (sp.get("tipo") as Tipo | null) || null;
  const initialMarca = sp.get("marca");

  const [vehicles, setVehicles] = useState<Vehicle[]>(VEHICLES);
  const [tipo, setTipo] = useState<Tipo | null>(initialTipo);
  const [marcas, setMarcas] = useState<string[]>(initialMarca ? [initialMarca] : []);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(PRICE_MAX);
  const [kmMin, setKmMin] = useState(0);
  const [kmMax, setKmMax] = useState(KM_MAX);
  const [anio, setAnio] = useState(0);
  const [trans, setTrans] = useState<"any" | "automatica" | "manual">("any");
  const [sort, setSort] = useState<Sort>("featured");
  const [search, setSearch] = useState("");

  useEffect(() => {
    setVehicles(loadVehicles());
  }, []);

  const allMarcas = useMemo(() => [...new Set(vehicles.map((v) => v.marca))].sort(), [vehicles]);
  const marcaCounts = useMemo(() => {
    const m: Record<string, number> = {};
    vehicles.forEach((v) => { m[v.marca] = (m[v.marca] || 0) + 1; });
    return m;
  }, [vehicles]);

  const filtered = useMemo(() => {
    const list = vehicles.filter((v) => {
      if (tipo && v.tipo !== tipo) return false;
      if (marcas.length && !marcas.includes(v.marca)) return false;
      if (v.precio < priceMin || v.precio > priceMax) return false;
      if (v.km < kmMin || v.km > kmMax) return false;
      if (anio && v.anio < anio) return false;
      if (trans !== "any" && v.transmision !== trans) return false;
      if (search) {
        const hay = `${v.marca} ${v.modelo}`.toLowerCase();
        if (!hay.includes(search.toLowerCase())) return false;
      }
      return true;
    });
    switch (sort) {
      case "price-asc": list.sort((x, y) => x.precio - y.precio); break;
      case "price-desc": list.sort((x, y) => y.precio - x.precio); break;
      case "year-desc": list.sort((x, y) => y.anio - x.anio); break;
      case "km-asc": list.sort((x, y) => x.km - y.km); break;
      default: list.sort((x, y) => (y.destacado ? 1 : 0) - (x.destacado ? 1 : 0));
    }
    return list;
  }, [vehicles, tipo, marcas, priceMin, priceMax, kmMin, kmMax, anio, trans, search, sort]);

  function toggleMarca(m: string, on: boolean) {
    setMarcas((cur) => on ? (cur.includes(m) ? cur : [...cur, m]) : cur.filter((x) => x !== m));
  }

  function clearAll() {
    setTipo(null);
    setMarcas([]);
    setPriceMin(0);
    setPriceMax(PRICE_MAX);
    setKmMin(0);
    setKmMax(KM_MAX);
    setAnio(0);
    setTrans("any");
    setSearch("");
  }

  const activeChips: Array<{ k: string; l: string; onClear: () => void }> = [];
  if (tipo) activeChips.push({ k: "tipo", l: "Tipo: " + typeLabel(tipo), onClear: () => setTipo(null) });
  marcas.forEach((m) => activeChips.push({ k: "marca:" + m, l: m, onClear: () => toggleMarca(m, false) }));
  if (anio) activeChips.push({ k: "anio", l: "Desde " + anio, onClear: () => setAnio(0) });
  if (trans !== "any") activeChips.push({ k: "trans", l: trans === "automatica" ? "Automática" : "Manual", onClear: () => setTrans("any") });
  if (priceMin > 0 || priceMax < PRICE_MAX) activeChips.push({
    k: "price",
    l: `€${priceMin.toLocaleString("es-ES")}–€${priceMax.toLocaleString("es-ES")}`,
    onClear: () => { setPriceMin(0); setPriceMax(PRICE_MAX); }
  });
  if (kmMin > 0 || kmMax < KM_MAX) activeChips.push({
    k: "km",
    l: `${kmMin.toLocaleString("es-ES")}–${kmMax.toLocaleString("es-ES")} km`,
    onClear: () => { setKmMin(0); setKmMax(KM_MAX); }
  });

  return (
    <>
      <div style={{ paddingTop: 140, paddingBottom: 32 }}>
        <div className="eyebrow">
          <span className="dot" />Catálogo · <span className="mono">{vehicles.length}</span> unidades disponibles
        </div>
        <h1 className="display h2" style={{ marginTop: 14 }}>Encuentra tu vehículo.</h1>
        <p className="muted" style={{ maxWidth: 520, marginTop: 14 }}>
          Filtra por marca, precio y kilometraje, o búscalo por nombre. Todos nuestros vehículos pasan por una revisión de 120 puntos antes de entrar al catálogo.
        </p>
      </div>

      <div className="catalog-layout" style={{ paddingTop: 0 }}>
        <aside className="filters">
          <div className="filter-group">
            <h6>Tipo de vehículo</h6>
            <div className="chip-row">
              {ALL_TIPOS.map((t) => (
                <button
                  key={t}
                  className={`chip ${tipo === t ? "active" : ""}`}
                  onClick={() => setTipo(tipo === t ? null : t)}
                >
                  {typeLabel(t)}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h6>Precio</h6>
            <RangeSlider
              min={0} max={PRICE_MAX} step={1000}
              valueMin={priceMin} valueMax={priceMax}
              onChange={(mn, mx) => { setPriceMin(mn); setPriceMax(mx); }}
              format={(v) => "€" + v.toLocaleString("es-ES")}
            />
          </div>

          <div className="filter-group">
            <h6>Marca</h6>
            <div className="check-row">
              {allMarcas.map((m) => (
                <label key={m} className="check">
                  <input
                    type="checkbox"
                    checked={marcas.includes(m)}
                    onChange={(e) => toggleMarca(m, e.target.checked)}
                  />
                  <span className="box" />
                  <span>{m}</span>
                  <span className="count">{marcaCounts[m]}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h6>Kilometraje</h6>
            <RangeSlider
              min={0} max={KM_MAX} step={500}
              valueMin={kmMin} valueMax={kmMax}
              onChange={(mn, mx) => { setKmMin(mn); setKmMax(mx); }}
              format={(v) => v.toLocaleString("es-ES") + " km"}
            />
          </div>

          <div className="filter-group">
            <h6>Año mínimo</h6>
            <select
              className="sort-select"
              style={{ width: "100%", paddingLeft: 14, marginTop: 6 }}
              value={anio}
              onChange={(e) => setAnio(+e.target.value)}
            >
              <option value="0">Cualquiera</option>
              <option value="2024">Desde 2024</option>
              <option value="2023">Desde 2023</option>
              <option value="2022">Desde 2022</option>
              <option value="2020">Desde 2020</option>
            </select>
          </div>

          <div className="filter-group">
            <h6>Transmisión</h6>
            <div className="radio-row">
              {(["any", "automatica", "manual"] as const).map((v) => (
                <label key={v} className="radio">
                  <input type="radio" name="trans" checked={trans === v} onChange={() => setTrans(v)} />
                  <span className="rdot" />
                  {v === "any" ? "Cualquiera" : v === "automatica" ? "Automática" : "Manual"}
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group" style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 18 }}>
            <button className="btn btn-ghost btn-sm" style={{ width: "100%" }} onClick={clearAll}>
              Limpiar filtros
            </button>
          </div>
        </aside>

        <div>
          <div className="toolbar">
            <div className="search">
              <IconSearch className="search-icon" />
              <input
                type="text"
                placeholder="Buscar por marca o modelo…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
            >
              <option value="featured">Destacados primero</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="year-desc">Año: más reciente</option>
              <option value="km-asc">Km: menor a mayor</option>
            </select>
          </div>

          {activeChips.length > 0 && (
            <div className="active-filters">
              {activeChips.map((c) => (
                <span key={c.k} className="active-filter">
                  {c.l}
                  <button aria-label="Quitar" onClick={c.onClear}><IconX /></button>
                </span>
              ))}
            </div>
          )}

          <div className="result-count">
            {filtered.length} unidad{filtered.length === 1 ? "" : "es"} encontrad{filtered.length === 1 ? "a" : "as"}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="icon"><IconSearch /></div>
              <h3>Sin coincidencias</h3>
              <p>No encontramos vehículos que cumplan estos criterios. Prueba a relajar algún filtro o limpia la selección.</p>
              <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={clearAll}>Limpiar filtros</button>
            </div>
          ) : (
            <div className="vehicle-grid">
              {filtered.map((v) => <VehicleCard key={v.id} v={v} />)}
            </div>
          )}
        </div>
      </div>
      <div style={{ height: 120 }} />
    </>
  );
}

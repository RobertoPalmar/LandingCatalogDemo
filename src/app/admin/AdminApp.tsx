"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  IconArrowRight, IconArrowUpRight, IconCheck, IconEdit, IconPlus,
  IconSearch, IconTrash, IconUpload, IconUser, IconX, TipoIcon
} from "@/components/icons";
import { VEHICLES } from "@/lib/data/vehicles";
import { AUTH_KEY, loadVehicles, resetVehicles, saveVehicles } from "@/lib/storage";
import { badgeLabel, formatKm, formatPrice, typeLabel } from "@/lib/helpers";
import type { Badge, Tipo, Vehicle } from "@/lib/types";

const VALID = { email: "admin@vertice.es", password: "vertice2026" };
const TIPOS: Tipo[] = ["moto", "sedan", "pickup", "deportivo", "electrico", "hatchback"];

function blankVehicle(nextId: string): Vehicle {
  return {
    id: nextId,
    marca: "",
    modelo: "",
    anio: new Date().getFullYear(),
    precio: 0,
    km: 0,
    tipo: "sedan",
    transmision: "automatica",
    combustible: "",
    motor: "",
    color: "",
    puertas: 4,
    traccion: "",
    imagen: "",
    descripcion: "",
    equipamiento: [],
    destacado: false,
    badge: null
  };
}

export function AdminApp() {
  const [authed, setAuthed] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    document.body.classList.add("admin-page");
    try { setAuthed(localStorage.getItem(AUTH_KEY) === "1"); } catch {}
    setHydrated(true);
    return () => { document.body.classList.remove("admin-page"); };
  }, []);

  if (!hydrated) return <div className="login-shell" />;

  if (!authed) return <LoginView onAuthed={() => setAuthed(true)} />;
  return <DashboardView onLogout={() => setAuthed(false)} />;
}

function LoginView({ onAuthed }: { onAuthed: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim().toLowerCase() === VALID.email && password === VALID.password) {
      try { localStorage.setItem(AUTH_KEY, "1"); } catch {}
      setError(false);
      onAuthed();
    } else {
      setError(true);
    }
  }

  return (
    <div className="login-shell">
      <div className="login-card">
        <Link className="logo" href="/">
          <span className="logo-mark">V</span>
          <span>Vértice Motors</span>
        </Link>
        <h1>Panel de administración</h1>
        <p className="sub">Inicia sesión para gestionar el catálogo, precios y promociones.</p>

        <form onSubmit={submit} autoComplete="off">
          {error && <div className="error">Credenciales incorrectas. Verifica el email y la contraseña.</div>}
          <div className="field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email" type="email" required placeholder="admin@vertice.es"
              value={email} onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="login-password">Contraseña</label>
            <input
              id="login-password" type="password" required placeholder="••••••••"
              value={password} onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" type="submit" style={{ marginTop: 8 }}>
            Iniciar sesión
            <IconArrowRight />
          </button>
        </form>

        <div className="hint">
          <strong>Credenciales demo</strong><br />
          Email · <span style={{ color: "var(--fg-muted)" }}>admin@vertice.es</span><br />
          Contraseña · <span style={{ color: "var(--fg-muted)" }}>vertice2026</span>
        </div>
      </div>
    </div>
  );
}

function DashboardView({ onLogout }: { onLogout: () => void }) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [searchTxt, setSearchTxt] = useState("");
  const [filterTipo, setFilterTipo] = useState<string>("");
  const [editing, setEditing] = useState<Vehicle | null>(null);
  const [creating, setCreating] = useState(false);
  const [toastMsg, setToastMsg] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => { setVehicles(loadVehicles().map((v) => ({ ...v }))); }, []);

  function toast(msg: string, type: "success" | "error" = "success") {
    setToastMsg({ msg, type });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2500);
  }

  function nextId(list: Vehicle[]): string {
    const nums = list.map((v) => parseInt(v.id.replace(/\D/g, ""), 10)).filter((n) => !isNaN(n));
    const max = nums.length ? Math.max(...nums) : 0;
    return "v" + String(max + 1).padStart(2, "0");
  }

  function persist(arr: Vehicle[]) {
    saveVehicles(arr);
    setVehicles(arr);
  }

  function logout() {
    try { localStorage.removeItem(AUTH_KEY); } catch {}
    onLogout();
  }

  const stats = useMemo(() => ({
    total: vehicles.length,
    destacados: vehicles.filter((v) => v.destacado).length,
    enOferta: vehicles.filter((v) => v.badge === "oferta").length,
    valor: vehicles.reduce((s, v) => s + (+v.precio || 0), 0)
  }), [vehicles]);

  const filtered = useMemo(() => vehicles.filter((v) => {
    if (filterTipo && v.tipo !== filterTipo) return false;
    if (searchTxt) {
      const hay = (v.marca + " " + v.modelo).toLowerCase();
      if (!hay.includes(searchTxt.toLowerCase())) return false;
    }
    return true;
  }), [vehicles, searchTxt, filterTipo]);

  function startNew() {
    setEditing(blankVehicle(nextId(vehicles)));
    setCreating(true);
  }
  function startEdit(v: Vehicle) {
    setEditing({ ...v, equipamiento: [...v.equipamiento] });
    setCreating(false);
  }
  function deleteById(id: string) {
    const v = vehicles.find((x) => x.id === id);
    if (!v) return;
    if (confirm(`¿Eliminar "${v.marca} ${v.modelo}" del catálogo? Esta acción no se puede deshacer.`)) {
      persist(vehicles.filter((x) => x.id !== id));
      toast("Vehículo eliminado");
    }
  }
  function restoreDefaults() {
    if (confirm("Restaurar el catálogo a los 18 vehículos originales. ¿Continuar?")) {
      resetVehicles();
      setVehicles(VEHICLES.map((v) => ({ ...v })));
      toast("Catálogo restaurado a valores originales");
    }
  }
  function saveEditing(data: Vehicle, isNew: boolean) {
    if (!data.marca || !data.modelo) {
      toast("Falta marca o modelo", "error");
      return;
    }
    let arr: Vehicle[];
    if (isNew) {
      arr = [data, ...vehicles];
      toast("Vehículo creado");
    } else {
      arr = vehicles.map((v) => v.id === data.id ? data : v);
      toast("Cambios guardados");
    }
    persist(arr);
    setEditing(null);
  }
  function deleteEditing() {
    if (!editing) return;
    if (confirm(`¿Eliminar "${editing.marca} ${editing.modelo}"?`)) {
      persist(vehicles.filter((v) => v.id !== editing.id));
      setEditing(null);
      toast("Vehículo eliminado");
    }
  }

  return (
    <div className="admin-shell">
      <header className="admin-nav">
        <div className="container inner">
          <div className="left">
            <Link className="logo" href="/">
              <span className="logo-mark">V</span>
              <span>Vértice Motors</span>
            </Link>
            <span className="badge-admin">Admin</span>
          </div>
          <div className="actions">
            <Link className="btn btn-ghost btn-sm" href="/" target="_blank">
              Ver web pública
              <IconArrowUpRight />
            </Link>
            <div className="user-badge">
              <IconUser />
              <span>admin@vertice.es</span>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={logout}>Cerrar sesión</button>
          </div>
        </div>
      </header>

      <main className="container dash-shell">
        <div style={{ marginBottom: 4 }}>
          <div className="eyebrow"><span className="dot" />Catálogo activo</div>
        </div>

        <div className="stats-row">
          <div className="cell"><div className="v">{stats.total}</div><div className="l">Total vehículos</div></div>
          <div className="cell"><div className="v">{stats.destacados}</div><div className="l">Destacados</div></div>
          <div className="cell"><div className="v">{stats.enOferta}</div><div className="l">En oferta</div></div>
          <div className="cell"><div className="v">{formatPrice(stats.valor)}</div><div className="l">Valor del inventario</div></div>
        </div>

        <div className="dash-toolbar">
          <h1>Vehículos</h1>
          <div className="search" style={{ flex: 1, maxWidth: 320 }}>
            <IconSearch className="search-icon" />
            <input
              type="text"
              placeholder="Buscar por marca o modelo…"
              value={searchTxt}
              onChange={(e) => setSearchTxt(e.target.value)}
            />
          </div>
          <select className="sort-select" value={filterTipo} onChange={(e) => setFilterTipo(e.target.value)}>
            <option value="">Todos los tipos</option>
            {TIPOS.map((t) => <option key={t} value={t}>{typeLabel(t)}</option>)}
          </select>
          <button className="btn btn-ghost btn-sm" onClick={restoreDefaults} title="Restaurar datos originales">Restaurar</button>
          <button className="btn btn-primary" onClick={startNew}>
            <IconPlus />
            Nuevo vehículo
          </button>
        </div>

        <div className="v-table">
          <table>
            <thead>
              <tr>
                <th style={{ width: "38%" }}>Vehículo</th>
                <th>Tipo</th>
                <th>Año</th>
                <th>Precio</th>
                <th>Km</th>
                <th>Estado</th>
                <th style={{ textAlign: "right" }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => {
                const badgeAccent = v.badge === "oferta" || v.badge === "nuevo";
                return (
                  <tr key={v.id}>
                    <td>
                      <div className="name-cell">
                        <div className="thumb">
                          {v.imagen
                            ? <img src={v.imagen} alt="" />
                            : <div className="placeholder"><div className="ph-icon"><TipoIcon tipo={v.tipo} /></div></div>
                          }
                        </div>
                        <div>
                          <div className="marca">{v.marca}</div>
                          <div className="name">{v.modelo}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="table-badge">{typeLabel(v.tipo)}</span></td>
                    <td>{v.anio}</td>
                    <td className="price">{formatPrice(v.precio)}</td>
                    <td>{formatKm(v.km)}</td>
                    <td>
                      {v.badge
                        ? <span className={`table-badge ${badgeAccent ? "accent" : ""}`}>{badgeLabel(v.badge)}</span>
                        : <span style={{ color: "var(--fg-faint)", fontFamily: "var(--font-mono)", fontSize: 11 }}>—</span>
                      }
                      {v.destacado && <span className="table-badge accent" style={{ marginLeft: 6 }}>Destacado</span>}
                    </td>
                    <td className="actions-cell">
                      <button className="icon-btn" title="Editar" onClick={() => startEdit(v)}><IconEdit /></button>
                      <button className="icon-btn danger" title="Eliminar" onClick={() => deleteById(v.id)}><IconTrash /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="table-empty">
              <div className="ic"><IconSearch /></div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 600, color: "var(--fg)", marginBottom: 4 }}>Sin resultados</div>
              <div style={{ fontSize: "13.5px" }}>Ajusta la búsqueda o el filtro de tipo.</div>
            </div>
          )}
        </div>
      </main>

      {editing && (
        <EditModal
          initial={editing}
          isNew={creating}
          onClose={() => setEditing(null)}
          onSave={saveEditing}
          onDelete={deleteEditing}
        />
      )}

      <div className={`toast ${toastMsg ? "show " + toastMsg.type : ""}`}>{toastMsg?.msg}</div>
    </div>
  );
}

function EditModal({
  initial, isNew, onClose, onSave, onDelete
}: {
  initial: Vehicle;
  isNew: boolean;
  onClose: () => void;
  onSave: (v: Vehicle, isNew: boolean) => void;
  onDelete: () => void;
}) {
  const [data, setData] = useState<Vehicle>(initial);
  const fileRef = useRef<HTMLInputElement>(null);
  const [openClass, setOpenClass] = useState("");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => setOpenClass("open"), 10);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  function update<K extends keyof Vehicle>(k: K, v: Vehicle[K]) {
    setData((cur) => ({ ...cur, [k]: v }));
  }

  function pickFile() { fileRef.current?.click(); }
  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2_000_000) {
      alert("Archivo demasiado pesado (máx 2 MB)");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      update("imagen", result);
    };
    reader.readAsDataURL(file);
  }

  function backdropClick(e: React.MouseEvent) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div className={`edit-backdrop ${openClass}`} role="dialog" aria-modal="true" onClick={backdropClick}>
      <div className="edit-modal">
        <div className="edit-head">
          <h2>{isNew ? "Nuevo vehículo" : `Editar · ${data.marca} ${data.modelo}`}</h2>
          <button className="icon-btn" aria-label="Cerrar" onClick={onClose}><IconX /></button>
        </div>

        <div className="edit-body">
          <div className="form-section">
            <h3>Identidad</h3>
            <div className="form-grid">
              <div className="admin-field field">
                <label>Marca</label>
                <input type="text" required value={data.marca} onChange={(e) => update("marca", e.target.value)} />
              </div>
              <div className="admin-field field">
                <label>Modelo</label>
                <input type="text" required value={data.modelo} onChange={(e) => update("modelo", e.target.value)} />
              </div>
              <div className="admin-field field">
                <label>Año</label>
                <input type="number" min={1990} max={2030} required value={data.anio || ""} onChange={(e) => update("anio", parseInt(e.target.value, 10) || new Date().getFullYear())} />
              </div>
              <div className="admin-field field">
                <label>Categoría</label>
                <select value={data.tipo} onChange={(e) => update("tipo", e.target.value as Tipo)}>
                  {(["moto", "sedan", "pickup", "deportivo", "electrico", "hatchback"] as Tipo[]).map((t) =>
                    <option key={t} value={t}>{typeLabel(t)}</option>
                  )}
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Imagen principal</h3>
            <div className="img-upload">
              <div className="img-preview">
                {data.imagen
                  ? <img src={data.imagen} alt="preview" />
                  : <div className="ph">Sin imagen<br />· Placeholder ·</div>
                }
              </div>
              <div className="img-controls">
                <input
                  type="text"
                  placeholder="https://… o sube un archivo"
                  value={data.imagen || ""}
                  onChange={(e) => update("imagen", e.target.value)}
                />
                <div className="row">
                  <button type="button" className="btn btn-ghost btn-sm" onClick={pickFile}>
                    <IconUpload />
                    Subir archivo
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => update("imagen", "")}>Quitar imagen</button>
                  <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={onFile} />
                </div>
                <div className="hint">JPG / PNG / WebP · 16:10 recomendado · máx ~1 MB</div>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Comercial</h3>
            <div className="form-grid">
              <div className="admin-field field">
                <label>Precio (€)</label>
                <input type="number" min={0} step={100} required value={data.precio || ""} onChange={(e) => update("precio", parseInt(e.target.value, 10) || 0)} />
              </div>
              <div className="admin-field field">
                <label>Kilometraje</label>
                <input type="number" min={0} required value={data.km || 0} onChange={(e) => update("km", parseInt(e.target.value, 10) || 0)} />
              </div>
              <div className="admin-field field">
                <label>Etiqueta</label>
                <select value={data.badge || ""} onChange={(e) => update("badge", (e.target.value || null) as Badge)}>
                  <option value="">Ninguna</option>
                  <option value="nuevo">Nuevo</option>
                  <option value="oferta">Oferta</option>
                  <option value="pocas-unidades">Pocas unidades</option>
                </select>
              </div>
              <div className="admin-field field">
                <label>Destacado en home</label>
                <label className="check" style={{ height: 42, padding: "0 12px", background: "rgba(255,255,255,0.02)", border: "1px solid var(--border-subtle)", borderRadius: "var(--r)" }}>
                  <input type="checkbox" checked={data.destacado} onChange={(e) => update("destacado", e.target.checked)} />
                  <span className="box" />
                  <span>Mostrar en sección destacados</span>
                </label>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Especificaciones técnicas</h3>
            <div className="form-grid">
              <div className="admin-field field">
                <label>Transmisión</label>
                <select value={data.transmision} onChange={(e) => update("transmision", e.target.value as "automatica" | "manual")}>
                  <option value="automatica">Automática</option>
                  <option value="manual">Manual</option>
                </select>
              </div>
              <div className="admin-field field">
                <label>Combustible</label>
                <input type="text" placeholder="Gasolina, Diésel, Eléctrico…" value={data.combustible} onChange={(e) => update("combustible", e.target.value)} />
              </div>
              <div className="admin-field field full">
                <label>Motor</label>
                <input type="text" placeholder="2.0L Turbo TSI…" value={data.motor} onChange={(e) => update("motor", e.target.value)} />
              </div>
              <div className="admin-field field">
                <label>Color</label>
                <input type="text" value={data.color} onChange={(e) => update("color", e.target.value)} />
              </div>
              <div className="admin-field field">
                <label>Tracción</label>
                <input type="text" placeholder="AWD, FWD, RWD, 4WD…" value={data.traccion} onChange={(e) => update("traccion", e.target.value)} />
              </div>
              <div className="admin-field field">
                <label>Puertas</label>
                <input type="number" min={0} max={6} value={data.puertas} onChange={(e) => update("puertas", parseInt(e.target.value, 10) || 0)} />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Descripción</h3>
            <div className="admin-field field">
              <textarea
                rows={4}
                placeholder="Una descripción comercial breve, evocativa y útil para el cliente final."
                value={data.descripcion}
                onChange={(e) => update("descripcion", e.target.value)}
              />
            </div>
          </div>

          <div className="form-section">
            <h3>Equipamiento (lista)</h3>
            <div className="equip-editor">
              {data.equipamiento.map((item, idx) => (
                <div key={idx} className="row">
                  <input
                    type="text"
                    placeholder="Ej: Cámara 360°"
                    value={item}
                    onChange={(e) => {
                      const arr = [...data.equipamiento];
                      arr[idx] = e.target.value;
                      update("equipamiento", arr);
                    }}
                  />
                  <button
                    type="button"
                    className="icon-btn danger"
                    title="Quitar"
                    onClick={() => update("equipamiento", data.equipamiento.filter((_, i) => i !== idx))}
                  >
                    <IconX />
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="add-btn"
                onClick={() => update("equipamiento", [...data.equipamiento, ""])}
              >
                + Añadir equipamiento
              </button>
            </div>
          </div>
        </div>

        <div className="edit-foot">
          {!isNew && (
            <button type="button" className="btn btn-ghost btn-sm" style={{ borderColor: "rgba(248,113,113,0.3)", color: "#f87171" }} onClick={onDelete}>
              Eliminar vehículo
            </button>
          )}
          <div className="right" style={{ marginLeft: "auto" }}>
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onSave({
                ...data,
                equipamiento: data.equipamiento.filter((x) => x && x.trim()).map((x) => x.trim())
              }, isNew)}
            >
              <IconCheck />
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

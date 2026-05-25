export type Tipo = "moto" | "sedan" | "pickup" | "deportivo" | "electrico" | "hatchback";
export type Badge = "nuevo" | "oferta" | "pocas-unidades" | null;
export type Transmision = "automatica" | "manual";

export type Vehicle = {
  id: string;
  marca: string;
  modelo: string;
  anio: number;
  precio: number;
  km: number;
  tipo: Tipo;
  transmision: Transmision;
  combustible: string;
  motor: string;
  color: string;
  puertas: number;
  traccion: string;
  imagen?: string;
  descripcion: string;
  equipamiento: string[];
  destacado: boolean;
  badge?: Badge;
};

export type Location = {
  id: string;
  nombre: string;
  direccion: string;
  horario: string;
  telefono: string;
  ubicacion: { x: number; y: number };
};

import type { Location } from "@/lib/types";

export const LOCATIONS: Location[] = [
  {
    id: "loc1",
    nombre: "Vértice Madrid Centro",
    direccion: "Paseo de la Castellana 142, 28046 Madrid",
    horario: "L-V 9:00–20:00 · Sáb 10:00–14:00",
    telefono: "+34 910 123 456",
    ubicacion: { x: 35, y: 45 }
  },
  {
    id: "loc2",
    nombre: "Vértice Barcelona Diagonal",
    direccion: "Av. Diagonal 580, 08021 Barcelona",
    horario: "L-V 9:00–20:00 · Sáb 10:00–14:00",
    telefono: "+34 931 555 234",
    ubicacion: { x: 65, y: 40 }
  },
  {
    id: "loc3",
    nombre: "Vértice Valencia",
    direccion: "Av. de Aragón 30, 46021 Valencia",
    horario: "L-V 9:00–20:00 · Sáb 10:00–14:00",
    telefono: "+34 961 222 789",
    ubicacion: { x: 55, y: 60 }
  },
  {
    id: "loc4",
    nombre: "Vértice Sevilla Nervión",
    direccion: "Av. Eduardo Dato 69, 41005 Sevilla",
    horario: "L-V 9:00–20:00 · Sáb 10:00–14:00",
    telefono: "+34 954 678 901",
    ubicacion: { x: 30, y: 75 }
  }
];

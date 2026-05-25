"use client";

import { useState } from "react";
import { IconArrowRight } from "@/components/icons";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => setSent(false), 3000);
      }}
    >
      <div className="field">
        <label htmlFor="f-name">Nombre</label>
        <input id="f-name" type="text" placeholder="Tu nombre" required />
      </div>
      <div className="field">
        <label htmlFor="f-email">Email</label>
        <input id="f-email" type="email" placeholder="hola@email.com" required />
      </div>
      <div className="field">
        <label htmlFor="f-phone">Teléfono</label>
        <input id="f-phone" type="tel" placeholder="+34 …" />
      </div>
      <div className="field">
        <label htmlFor="f-interest">Vehículo de interés</label>
        <select id="f-interest" defaultValue="">
          <option value="">Sin preferencia</option>
          <option>Sedán</option>
          <option>Pickup</option>
          <option>Deportivo</option>
          <option>Eléctrico</option>
          <option>Hatchback</option>
          <option>Moto</option>
        </select>
      </div>
      <div className="field full">
        <label htmlFor="f-msg">Mensaje</label>
        <textarea id="f-msg" rows={4} placeholder="Cuéntanos en una frase qué buscas o qué presupuesto manejas." />
      </div>
      <div className="full" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <p className="mono" style={{ fontSize: 11, color: "var(--fg-dim)", margin: 0, letterSpacing: "0.1em", textTransform: "uppercase" }}>
          {sent ? "✓ Mensaje enviado · Te contactamos pronto" : "Respuesta < 2h hábiles"}
        </p>
        <button className="btn btn-primary" type="submit">
          Enviar mensaje
          <IconArrowRight />
        </button>
      </div>
    </form>
  );
}

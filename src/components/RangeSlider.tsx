"use client";

import { useCallback, useRef } from "react";

export function RangeSlider({
  min, max, step, valueMin, valueMax, onChange, format
}: {
  min: number;
  max: number;
  step: number;
  valueMin: number;
  valueMax: number;
  onChange: (mn: number, mx: number) => void;
  format: (v: number) => string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<"min" | "max" | null>(null);

  const pctMin = ((valueMin - min) / (max - min)) * 100;
  const pctMax = ((valueMax - min) / (max - min)) * 100;

  const valueFromClient = useCallback((clientX: number) => {
    const track = trackRef.current;
    if (!track) return 0;
    const rect = track.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const raw = min + p * (max - min);
    return Math.round(raw / step) * step;
  }, [min, max, step]);

  const handleDown = (which: "min" | "max") => (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    draggingRef.current = which;
    moveTo(e.clientX);
  };
  const handleMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    moveTo(e.clientX);
  };
  const handleUp = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    try { (e.target as HTMLElement).releasePointerCapture(e.pointerId); } catch {}
    draggingRef.current = null;
  };

  function moveTo(clientX: number) {
    const v = valueFromClient(clientX);
    if (draggingRef.current === "min") {
      onChange(Math.min(v, valueMax - step), valueMax);
    } else if (draggingRef.current === "max") {
      onChange(valueMin, Math.max(v, valueMin + step));
    }
  }

  return (
    <div className="range">
      <div className="range-track" ref={trackRef}>
        <div className="range-fill" style={{ left: `${pctMin}%`, width: `${pctMax - pctMin}%` }} />
        <div
          className="range-thumb"
          style={{ left: `${pctMin}%` }}
          onPointerDown={handleDown("min")}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
        />
        <div
          className="range-thumb"
          style={{ left: `${pctMax}%` }}
          onPointerDown={handleDown("max")}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
        />
      </div>
      <div className="range-vals">
        <span>{format(valueMin)}</span>
        <span>{format(valueMax)}</span>
      </div>
    </div>
  );
}

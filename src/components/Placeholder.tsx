import { TipoIcon } from "@/components/icons";
import type { Tipo } from "@/lib/types";

export function Placeholder({
  tipo, label, corner
}: { tipo: Tipo; label?: string; corner?: string }) {
  return (
    <div className="placeholder">
      <div className="ph-icon"><TipoIcon tipo={tipo} /></div>
      {corner ? <div className="corner">{corner}</div> : null}
      {label ? <div className="label">{label}</div> : null}
    </div>
  );
}
